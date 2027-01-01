// Superfocus Desktop-Shell (Tauri 2).
//
// Das Frontend ist die Blood/Wasm-App aus ../dist-web (gebaut mit
// ../web/build-web.sh). Die Shell ist bewusst duenn: Fenster, Bundle und
// spaeter native Dienste (Datei-Speicherung im App-Datenordner,
// Benachrichtigungen, Tray). Aktuell speichert das Frontend im
// localStorage der WebView, genau wie im Browser.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    superfocus_lib::run()
}
