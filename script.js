document.getElementById("translateBtn").addEventListener("click",function(){
var text=document.getElementById("sourceText").value;
var source=document.getElementById("sourceLang").value;
var target=document.getElementById("targetLang").value;
if(!text){
alert("Please enter some text to translate!");
return;
}
var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(text)+"&langpair="+source+"|"+target;
fetch(url)
.then(function(response){
return response.json();
})
.then(function(data){
document.getElementById("targetText").value=data.responseData.translatedText;
})
.catch(function(error){
alert("Error connecting to translation service.");
});
});