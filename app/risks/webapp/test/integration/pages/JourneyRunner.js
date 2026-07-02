sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"risks/test/integration/pages/RiskList",
	"risks/test/integration/pages/RiskObjectPage"
], function (JourneyRunner, RiskList, RiskObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('risks') + '/test/flp.html#app-preview',
        pages: {
			onTheRiskList: RiskList,
			onTheRiskObjectPage: RiskObjectPage
        },
        async: true
    });

    return runner;
});

