"use strict";
class BaseApp {
    appName;
    constructor(appName) {
        this.appName = appName;
    }
    launch() {
        console.log(`Launching ${this.appName}...`);
    }
}
class HybridApplication extends BaseApp {
    constructor(appName) {
        super(appName);
    }
    paymentProcess() {
        console.log("Payment: Processing transaction...");
    }
    postStatus() {
        console.log("Status: Story/status uploaded.");
    }
    calling() {
        console.log("Voice Call: Dialing...");
    }
    receiving() {
        console.log("Voice Call: Call connected.");
    }
    liveLocationShare() {
        console.log("Location: Live location sharing started.");
    }
    currentLocationShare() {
        console.log("Location: Current pin sent.");
    }
    run() {
        this.launch();
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();
        this.liveLocationShare();
        this.currentLocationShare();
    }
}
// Create object and execute
const hybridApp = new HybridApplication("WhatsApp-Style Super App");
hybridApp.run();
