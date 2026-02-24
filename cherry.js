function myFunction() {
    var greeting;
    var time = new Date().getHours();

    if (time < 10) {
        greeting = "Good Afternoon";
    }

    else if (time < 20) {
        greeting = "welcome!";
    }

    else {
        greeting = "Have a wonderful day"
    }

    console.log(time)
    console.log(greeting)
}
myFunction()