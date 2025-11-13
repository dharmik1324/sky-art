const paypal = require('paypal-rest-sdk');

paypal.configure({
    mode: 'sandbox',
    client_id: 'AQ8890wMI4--LuH2xwgJtXyLCOpeqmj7pMFneGaymc3O8yfG5YHjzD-OIvCU5uprL0htGc72gKrrRk3m',
    client_secret: 'EB-Pt1Ika7opXR2OJPt_uqzBXViAqPPP-CWY2_-y7GXMQ1-LrOfjggJ7llNAKbmUWczvq6-9YfYnasga'
});
module.exports = paypal