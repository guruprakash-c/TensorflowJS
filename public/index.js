$("#imageBrwsr").change(function(){
    let reader = new FileReader();
    reader.onload = function(){
        let dataURL = reader.result;
        $("#upldImg").attr("src",dataURL);
        $("#predictionList").empty();
    }
    let file = $("#imageBrwsr").prop('files')[0];
    reader.readAsDataURL(file);
});