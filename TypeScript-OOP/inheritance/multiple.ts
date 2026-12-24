interface PaymentMethod {
    paymentProcess(): void;
}

interface StatusModel {
    postStatus(): void;
}

interface VoiceCallModel {
    calling(): void;
    receiving(): void;
}

interface LocationShareModel {
    liveLocationShare(): void;
    currentLocationShare(): void;
}

class StartApplication
    implements PaymentMethod, StatusModel, VoiceCallModel, LocationShareModel
{
    paymentProcess(): void {
        console.log("PaymentMethod: Processing payment...");
    }

    postStatus(): void {
        console.log("StatusModel: Status posted successfully.");
    }

    calling(): void {
        console.log("VoiceCallModel: Placing a voice call...");
    }

    receiving(): void {
        console.log("VoiceCallModel: Receiving an incoming voice call...");
    }

    liveLocationShare(): void {
        console.log("LocationShareModel: Sharing live location...");
    }

    currentLocationShare(): void {
        console.log("LocationShareModel: Sharing current location...");
    }

    run(): void {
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