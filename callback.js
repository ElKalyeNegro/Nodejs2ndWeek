const runLogic = function(){
    console.log("Business logic is running...");
}
//executor = callback = runlogic
function executor(callback){

    console.log("Preparing to execute");
    callback();

}

executor(runLogic);