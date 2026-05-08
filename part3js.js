function sendEmail(event){
    const fromname=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const phone=document.getElementById("phone").value;
    const message=document.getElementById("message").value;





var templateParams = {
        from_name: fromname,
        email: email,
        phone: phone,
        message: message
};

 emailjs.send(
        "service_igqa8hb_jsp1",
        "template_l8oa161",
        templateParams
    ).then(
        function (response) {
            alert("Feedback sent successfully!");
            console.log("SUCCESS!", response.status, response.text);
        },
        function (error) {
            alert("Failed to send feedback");
            console.log("FAILED...", error);
        }
    );

}