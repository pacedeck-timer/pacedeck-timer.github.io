use tauri::{Emitter, Manager, WindowEvent};

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Global shortcuts work even while PowerPoint / a PDF viewer has focus.
            //   Ctrl+Alt+S     : start / pause (Ctrl+Alt+Space too, unless an IME owns it)
            //   Ctrl+Alt+Right : next segment
            //   Ctrl+Alt+Left  : previous segment
            //   Ctrl+Alt+M     : show / hide the mini timer
            #[cfg(desktop)]
            {
                use tauri_plugin_global_shortcut::{
                    Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState,
                };
                let mods = Some(Modifiers::CONTROL | Modifiers::ALT);
                let bindings = [
                    (Shortcut::new(mods, Code::KeyS), "toggle"),
                    (Shortcut::new(mods, Code::Space), "toggle"),
                    (Shortcut::new(mods, Code::ArrowRight), "next"),
                    (Shortcut::new(mods, Code::ArrowLeft), "prev"),
                    (Shortcut::new(mods, Code::KeyM), "mini"),
                ];
                let table = bindings.clone();
                app.handle().plugin(
                    tauri_plugin_global_shortcut::Builder::new()
                        .with_handler(move |app, shortcut, event| {
                            if event.state() != ShortcutState::Pressed {
                                return;
                            }
                            if let Some((_, cmd)) = table.iter().find(|(s, _)| s == shortcut) {
                                let _ = app.emit("pd-cmd", *cmd);
                            }
                        })
                        .build(),
                )?;
                for (s, _) in bindings {
                    // Another app may already own a combination; keep running without it.
                    if let Err(e) = app.global_shortcut().register(s) {
                        eprintln!("shortcut not registered: {e}");
                    }
                }
            }
            Ok(())
        })
        .on_window_event(|window, event| match event {
            // Closing the main window quits the app, even if the mini timer is open.
            WindowEvent::CloseRequested { .. } if window.label() == "main" => {
                window.app_handle().exit(0);
            }
            // The mini window's close button only hides it.
            WindowEvent::CloseRequested { api, .. } if window.label() == "mini" => {
                api.prevent_close();
                let _ = window.hide();
            }
            _ => {}
        })
        .run(tauri::generate_context!())
        .expect("error while running PaceDeck Timer");
}
