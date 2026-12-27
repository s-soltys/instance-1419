import AppKit
import WebKit

final class Host: NSObject, NSApplicationDelegate, WKScriptMessageHandler, WKNavigationDelegate {
    var window: NSWindow!
    var view: WKWebView!
    let test = CommandLine.arguments.contains("--smoke")

    func applicationDidFinishLaunching(_ note: Notification) {
        let config = WKWebViewConfiguration()
        if test { config.websiteDataStore = .nonPersistent() }
        config.mediaTypesRequiringUserActionForPlayback = []
        config.userContentController.add(self, name: "fullscreen")
        let frame = NSScreen.main?.visibleFrame ?? NSRect(x:0,y:0,width:1280,height:800)
        let width = min(frame.width * 0.92, frame.height * 1.52, 1690)
        let rect = NSRect(x:0,y:0,width:width,height:width*0.6)
        window = NSWindow(contentRect:rect,styleMask:[.titled,.closable,.miniaturizable,.resizable],backing:.buffered,defer:false)
        window.minSize = NSSize(width:730,height:450)
        window.title="Instance 1419 — Afterlight"
        window.backgroundColor = .black
        window.appearance = NSAppearance(named:.darkAqua)
        window.collectionBehavior = .fullScreenPrimary
        view = WKWebView(frame:rect, configuration:config)
        view.underPageBackgroundColor = .black
        view.navigationDelegate = self
        window.contentView=view
        window.center()
        let main = NSMenu()
        let root = NSMenuItem()
        main.addItem(root)
        let appMenu = NSMenu()
        root.submenu=appMenu
        let fs = appMenu.addItem(withTitle:"Toggle Full Screen",action:#selector(NSWindow.toggleFullScreen(_:)),keyEquivalent:"f")
        fs.keyEquivalentModifierMask=[.control,.command]
        appMenu.addItem(withTitle:"Minimize",action:#selector(NSWindow.miniaturize(_:)),keyEquivalent:"m")
        appMenu.addItem(withTitle:"Quit Afterlight",action:#selector(NSApplication.terminate(_:)),keyEquivalent:"q")
        NSApp.mainMenu=main
        if test {
            window.orderBack(nil)
            DispatchQueue.main.asyncAfter(deadline:.now()+40){exit(2)}
        } else {
            window.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps:true)
        }
        window.makeFirstResponder(view)
        let url = Bundle.main.url(forResource:"index",withExtension:"html")!
        view.loadFileURL(url,allowingReadAccessTo:url)
    }
    func userContentController(_ controller:WKUserContentController,didReceive message:WKScriptMessage){
        if message.name == "fullscreen" {window.toggleFullScreen(nil)}
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool {true}
    func webView(_ webView:WKWebView,didFinish navigation:WKNavigation!){
        guard test else {return}
        DispatchQueue.main.asyncAfter(deadline:.now()+4){
            self.view.evaluateJavaScript("""
            (()=>{const loaded=!!window.webkit.messageHandlers.fullscreen && document.querySelector('#cinema canvas')?.width>1 && !document.body.classList.contains('still');
            document.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
            return [loaded,document.body.dataset.mode,document.querySelector('.dialog p')?.textContent || ''].join('|')})()
            """){value,error in
                print(value ?? error?.localizedDescription ?? "no response")
                if let result=value as? String,result.hasPrefix("true|wake|Good morning"){exit(0)}
                exit(1)
            }
        }
    }
}
let app=NSApplication.shared
let host=Host()
app.setActivationPolicy(host.test ? .accessory : .regular)
app.delegate=host
app.run()
