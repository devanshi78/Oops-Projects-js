// 4. Payment Gateway

class Payment {
    pay(amount){
        console.log(`paying ${amount}`);
    }
}

class CreditCard extends Payment{
    pay(amount){
        console.log(`Paid ${amount} using credit card.`)
    }
}

class PayPal extends Payment{
    pay(amount){
        console.log(`Paid ${amount} using Paypal`)
    }
}

let payment = [new CreditCard(), new PayPal()];
payment.forEach(p => p.pay(500));