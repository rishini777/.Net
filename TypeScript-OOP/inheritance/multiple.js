"use strict";
class StartApplication {
    paymentProcess() {
        console.log("PaymentMethod: Processing payment...");
    }
    postStatus() {
        console.log("StatusModel: Status posted successfully.");
    }
    calling() {
        console.log("VoiceCallModel: Placing a voice call...");
    }
    receiving() {
        console.log("VoiceCallModel: Receiving an incoming voice call...");
    }
    liveLocationShare() {
        console.log("LocationShareModel: Sharing live location...");
    }
    currentLocationShare() {
        console.log("LocationShareModel: Sharing current location...");
    }
    run() {
        console.log("StartApplication: Application is running!\n");
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();
        this.liveLocationShare();
        this.currentLocationShare();
    }
}
// Create object and invoke methods
const app = new StartApplication();
app.run();
