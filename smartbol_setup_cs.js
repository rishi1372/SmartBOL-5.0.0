/*********************************************************************************************
 * Copyright © 2024, Oracle and/or its LST Counsaltacy Pvt. Ltd., All rights reserved.
 *
 * Name:            SmartBOL Setup CS (smartbol_setup_cs.js)
 *
 * Version:         2.1.0   -   15-Jan-2024  -   PB.     -   Initial development.
 *                  2.1.0   -   28-Nov-2024  -   PB.     -   Adding new features.
 *                  5.0.0   -   15-Dec-2024  -   PB.     -   Adding new features.
 *
 * Author:          LiveStrong Technologies
 *
 * Purpose:         This script is used to display the SmartBOL Setup to the client.
 *
 * Script:          customscript_smartbol_setup_cs
 *
 * Notes:
 *
 * Dependencies: 
 *
 * Libraries:
 *********************************************************************************************/
/**
 * @NApiVersion 2.1
 * @NScriptType ClientScript
 * @NModuleScope Public
 */
define(['N/url', 'N/https', 'N/currentRecord'],
/**
 * @param {url} url
 * @param {https} https
 * @param {currentRecord} currentRecord
 */
function(url, https, currentRecord)
{
    var strDebugTitle = 'smartbol_setup_cs';
    var nIsActivePDFDownloadFlg = false;
    var nIsActivePDFDownloadFieldChangedFlg = false;

    /**
     * Function to be executed after page is initialized.
     *
     * @param {Object} context
     * @param {Record} context.currentRecord - Current form record
     * @param {string} context.mode - The mode in which the record is being accessed (create, copy, or edit)
     *
     * @since 2015.2
     */
    function pageInit(context)
    {
        var objRecord = context.currentRecord;
        var isActivePDFDownload = objRecord.getValue({ fieldId: "custpage_smartbol_active_pdf_download" });
        if(isActivePDFDownload == false) {
            nIsActivePDFDownloadFlg = true;
        }
    }

    /**
     * Function to be executed when a field is changed by a user or client side call.
     *
     * @param {Object} context
     * @param {Record} context.currentRecord - Current form record
     * @param {string} context.sublistId - Sublist name
     * @param {string} context.fieldId - Field name
     * @param {number} context.lineNum - Line number. Will be undefined if not a sublist or matrix field
     * @param {number} context.columnNum - Line number. Will be undefined if not a matrix field
     *
     * @since 2015.2
     */
    function fieldChanged(context)
    {
        strDebugTitle = 'smartbol_setup_cs (fieldChanged) ';
        try
        {
            var objRecord = context.currentRecord;
            var sublistID = context.sublistId;
            var fieldID = context.fieldId;
            if(sublistID == "custpage_list_smartbol_shipment_details")
            {
                if(fieldID == "custpage_smartbol_static_value_fields")
                {
                    var nShipmentStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nShipmentStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_netsuite_fields")
                {
                    var nShipmentNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nShipmentNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_static_value_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_shipper_address")
            {
                if(fieldID == "custpage_smartbol_address_static_fields")
                {
                    var nAddressStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nAddressStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_address_ns_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_address_ns_fields")
                {
                    var nAddressNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nAddressNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_address_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_consignee_address")
            {
                if(fieldID == "custpage_smartbol_consigne_static_fields")
                {
                    var nConsigneeStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nConsigneeStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_consig_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_consig_netsuite_fields")
                {
                    var nConsigneeNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nConsigneeNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_consigne_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_bill_to_address")
            {
                if(fieldID == "custpage_smartbol_billto_static_fields")
                {
                    var nBillToStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nBillToStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_billto_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_billto_netsuite_fields")
                {
                    var nBillToNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nBillToNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_billto_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_line_items")
            {
                if(fieldID == "custpage_smartbol_line_static_fields")
                {
                    var nLineItemStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nLineItemStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_line_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_line_netsuite_fields")
                {
                    var nLineItemNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nLineItemNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_line_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_salesord_shipment_details")
                {
                    if(fieldID == "custpage_smartbol_salesord_static_value_fields")
                    {
                        var nShipmentStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                        if(isThereValue(nShipmentStaticValueFields)) {
                            objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_netsuite_fields", value: "" });
                        }
                    }
                    if(fieldID == "custpage_smartbol_salesord_netsuite_fields")
                    {
                        var nShipmentNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                        if(isThereValue(nShipmentNetSuiteFields)) {
                            objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_static_value_fields", value: "" });
                        }
                    }
            }
            if(sublistID == "custpage_list_smartbol_salesord_shipper_address")
            {
                if(fieldID == "custpage_smartbol_salesord_address_static_fields")
                {
                    var nAddressStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nAddressStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_address_ns_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_salesord_address_ns_fields")
                {
                    var nAddressNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nAddressNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_address_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_salesord_consignee_address")
            {
                if(fieldID == "custpage_smartbol_salesord_consigne_static_fields")
                {
                    var nConsigneeStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nConsigneeStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_consig_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_salesord_consig_netsuite_fields")
                {
                    var nConsigneeNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nConsigneeNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_consigne_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_salesord_bill_to_address")
            {
                if(fieldID == "custpage_smartbol_salesord_billto_static_fields")
                {
                    var nBillToStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nBillToStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_billto_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_salesord_billto_netsuite_fields")
                {
                    var nBillToNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nBillToNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_billto_static_fields", value: "" });
                    }
                }
            }
            if(sublistID == "custpage_list_smartbol_salesord_line_items")
            {
                if(fieldID == "custpage_smartbol_salesord_line_static_fields")
                {
                    var nLineItemStaticValueFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nLineItemStaticValueFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_line_netsuite_fields", value: "" });
                    }
                }
                if(fieldID == "custpage_smartbol_salesord_line_netsuite_fields")
                {
                    var nLineItemNetSuiteFields = objRecord.getCurrentSublistValue({ sublistId: sublistID, fieldId: fieldID });
                    if(isThereValue(nLineItemNetSuiteFields)) {
                        objRecord.setCurrentSublistValue({ sublistId: sublistID, fieldId: "custpage_smartbol_salesord_line_static_fields", value: "" });
                    }
                }
            }
            if(fieldID == "custpage_smartbol_active_pdf_download")
            {
                var nIsActivePDFDownload = objRecord.getValue({ fieldId: fieldID });
                if(nIsActivePDFDownload == true)
                {
                    nIsActivePDFDownloadFlg = false;
                    nIsActivePDFDownloadFieldChangedFlg = false;
                }
                if(nIsActivePDFDownload == false) {
                    nIsActivePDFDownloadFieldChangedFlg = true;
                }
            }
        }
        catch (err) {
            alert(strDebugTitle+" || Error: "+JSON.stringify({ error: { code: err.name, message: err.message } }));
        }
    }

    /**
     * Function to be executed after the submit button is pressed but before the form is submitted.
     *
     * @param {Object} context
     * @param {Record} context.currentRecord - Current form record
     *
     * @since 2015.2
     */
    function saveRecord(context)
    {
        strDebugTitle = 'smartbol_setup_cs (saveRecord) ';
        try
        {
            var objRecord = context.currentRecord;
            if(nIsActivePDFDownloadFlg == true || nIsActivePDFDownloadFieldChangedFlg == true) 
            {
                var nFieldMapedLines = [];
                var nPDFDownloadLines = objRecord.getLineCount({ sublistId: "custpage_list_smartbol_pdf_download" });
                for(var i=0; i<nPDFDownloadLines; i++) 
                {
                    var nSignedPDFDownloadNetSuiteFields = objRecord.getSublistValue({ sublistId: "custpage_list_smartbol_pdf_download", fieldId: "custpage_smartbol_sig_pdf_down_ns_fields", line: i });
                    if(isThereValue(nSignedPDFDownloadNetSuiteFields)) {
                        nFieldMapedLines.push(nSignedPDFDownloadNetSuiteFields);
                    }
                }
                if(nFieldMapedLines.length > 0) {
                    alert('The "Is Active PDF Download" field is required, because you have mapped the PDF Download fields.');
                    return false;
                } 
            }
            else
            {
                var nFieldMapedLines = [];
                var nPDFDownloadLines = objRecord.getLineCount({ sublistId: "custpage_list_smartbol_pdf_download" });
                for(var i=0; i<nPDFDownloadLines; i++) 
                {
                    var nSignedPDFDownloadNetSuiteFields = objRecord.getSublistValue({ sublistId: "custpage_list_smartbol_pdf_download", fieldId: "custpage_smartbol_sig_pdf_down_ns_fields", line: i });
                    if(isThereValue(nSignedPDFDownloadNetSuiteFields)) {
                        nFieldMapedLines.push(nSignedPDFDownloadNetSuiteFields);
                    }
                }
                if(nFieldMapedLines.length == 0)
                {
                    var nIsActivePDFDownload = objRecord.getValue({ fieldId: "custpage_smartbol_active_pdf_download" });
                    if(nIsActivePDFDownload == true) {
                        objRecord.setValue({ fieldId: "custpage_smartbol_active_pdf_download", value: false });
                    }
                }
            }
            return true;
        }
        catch(err) {
            alert(strDebugTitle+" || Error: "+JSON.stringify({ error: { code: err.name, message: err.message } }));
        }
    }
    function _fnSmartBOLSetupWinClose() {
        window.close(true);
    }
    function sendToSmartBOL() 
    {
        try
        {
            var recordID = custpage_smartbol_record_id.value;
            var recordType = custpage_smartbol_record_type.value;
            var nHeaders = new Array();
            nHeaders['Content-type'] = 'application/json';
            var nSuiteletUrl = url.resolveScript({ scriptId: 'customscript_smartbol_button_trigger_su', deploymentId: 'customdeploy_smartbol_button_trigger_su', returnExternalUrl: false });
            nSuiteletUrl += '&recordId=' + encodeURIComponent(recordID);
            nSuiteletUrl += '&recordType=' + encodeURIComponent(recordType);
            var nResponse = https.get({ url: nSuiteletUrl, headers: nHeaders });
            window.location.reload();
        } catch(err) {
            alert(strDebugTitle+" || Error: "+JSON.stringify({ error: { code: err.name, message: err.message } }));
        } 
    }
    function isThereValue(value) {
        if (value != 'null' && value != null && value != '' && value != undefined && value != 'undefined' && value != 'NaN' && value != NaN)
            return true;
        else
            return false;
    }
    return {
        pageInit     : pageInit,
        fieldChanged : fieldChanged,
        saveRecord   : saveRecord,
        _fnSmartBOLSetupWinClose : _fnSmartBOLSetupWinClose,
        sendToSmartBOL : sendToSmartBOL
    };
});