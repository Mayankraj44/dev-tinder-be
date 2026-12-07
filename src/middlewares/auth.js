const isAdminAuthenticated = (req, res, next) => {
    console.log('Admin middleware');
    const isAdmin = false; // Replace with your actual admin check logic
    if (!isAdmin) {
        next({ code: 401, message: 'Unauthorized admin' });
        console.log('After first next()');
    }
    else{
        next();
    }
}

const isUserAuthenticated = (req, res, next) => {
    console.log('User middleware');
    const isUser = true; // Replace with your actual user check logic      
    if (!isUser) {
        next({ code: 401, message: 'Unauthorized user' });
        console.log('After first next()');
    }   
    else{
        next();
    }   
}

module.exports = {
    isAdminAuthenticated,
    isUserAuthenticated
}