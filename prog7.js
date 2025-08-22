// 7. Payment Gateway in an E-Commerce App

class Payment{
    process(amount){
        console.log(`Processing payment of ₹${amount}`);
    }
}

class CreditCard extends Payment{
    process(amount){
        console.log(`Paid ₹${amount} using Credit card`);
    }
}

class UPI extends Payment{
    process(amount){
        console.log(`Paid ₹${amount} using UPI`);
    }
}

class PayPal extends Payment{
    process(amount){
        console.log(`Paid ₹${amount} using Paypal`)
    }
}

function checkout(amount, paymentMethod){
    paymentMethod.process(amount);
}

checkout(1000, new CreditCard());
checkout(2000, new UPI());
checkout(5000, new PayPal());