function Log(stack, level, packageName, message) {
    const logData = {
        stack: stack,
        level: level,
        package: packageName,
        message: message
    };
    fetch('http://20.207.122.201/evaluation-service/logs', {
        method: 'POST',
        body: JSON.stringify(logData)
    })
        .then(response => {
            if (response.status != 200) {
                throw new Error('Network response is not ok');
            }
            console.log('Log sent successfully');
            return response.json();
        }
    )
}
export default Log;