sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"anubhav/manageorder/test/integration/pages/POSetList.gen",
	"anubhav/manageorder/test/integration/pages/POSetObjectPage.gen",
	"anubhav/manageorder/test/integration/pages/POItemSetObjectPage.gen"
], function (JourneyRunner, POSetListGenerated, POSetObjectPageGenerated, POItemSetObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('anubhav/manageorder') + '/test/flp.html#app-preview',
        pages: {
			onThePOSetListGenerated: POSetListGenerated,
			onThePOSetObjectPageGenerated: POSetObjectPageGenerated,
			onThePOItemSetObjectPageGenerated: POItemSetObjectPageGenerated
        },
        async: true
    });

    return runner;
});

