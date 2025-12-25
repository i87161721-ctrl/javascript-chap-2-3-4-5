// Global User Information
var userName = "Iqra Khan";
var userEmail = "i87161721@gmail.com";
var userAge = 20;
var birthYear = 2005;

function runChap2() {
    alert("Hello World");
    alert(userName);
    alert(userAge + " years old");
    alert("Certified Mobile Application Development");
    
    var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
    alert(pizza);

    alert("My email address is " + userEmail);
    alert("I am trying to learn from the Book A smarter way to learn JavaScript");
    
    var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
    alert(design);

    document.getElementById("result-box").innerHTML = "<h3>Chapter 2: Strings</h3><p>Yah! I can write HTML content through JavaScript.</p><p>" + design + "</p>";
}

function runChap3() {
    alert("I am " + userAge + " years old");
    var visits = 15;
    alert("You have visited this site " + visits + " times");

    var content = "My birth year is " + birthYear + "<br>Data type of variable is number.<br><br>";
    content += "<b>" + userName + "</b> ordered <b>5 T-shirts</b> on XYZ Store.";
    
    document.getElementById("result-box").innerHTML = "<h3>Chapter 3: Numbers</h3>" + content;
}

function runChap4() {
    var rules = "<h3>Rules for naming JS variables</h3>" +
        "• Names can only contain numbers, $ and _. (e.g. $my_1stVariable)<br>" +
        "• Must begin with a letter, $ or _. (e.g. $name, _name or name)<br>" +
        "• Names are case sensitive.<br>" +
        "• Names should not be JS keywords.";
    
    document.getElementById("result-box").innerHTML = rules;
}

function runChap5() {
    var val1 = 10, val2 = 5;
    var sum = val1 + val2;


    console.clear();
    console.log("--- Math Operations ---");
    console.log("Sum: " + sum);
    console.log("5 Tickets: " + (600*5) + " PKR");
    console.log("Multiplication Table of 4:");
    for(var i=1; i<=10; i++) {
        console.log("4 x " + i + " = " + (4*i));
    }

    var result = "Sum of " + val1 + " and " + val2 + " is " + sum + "<br>";
    result += "Total cost for 5 tickets: " + (600 * 5) + " PKR<br><br>";
    result += "<span style='color: #00d2ff'><i>Check Console (F12) for Table of 4!</i></span>";

    document.getElementById("result-box").innerHTML = "<h3>Chapter 5: Math</h3>" + result;
}