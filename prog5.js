// 5. Notification System

class Notification{
    send(message){
        console.log("sending notification:",message);
    }
}

class EmailNotification{
    send(message){
        console.log("Email sent:",message);
    }
}

class SMSNotification{
    send(message){
        console.log("SMS sent:",message);
    }
}

let notifyusers = [new EmailNotification(), new SMSNotification()];
notifyusers.forEach(n => n.send("Your Order has been shipped!"));