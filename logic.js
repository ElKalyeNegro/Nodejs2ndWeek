// function expression simpleLog
const simpleLog = function(message) {
    console.log(message);
};

// function expression errorLog
const errorLog = function(message) {
    console.log(" *** " + message + " *** ");
};

// higher order function statusUpdate
function statusUpdate(message, formatFunc) {
    formatFunc(message);
}

// call statusUpdate with different formats
statusUpdate("Server started successfully", simpleLog);
statusUpdate("Connection Timeout", errorLog);