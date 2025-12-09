/*********************************************************************************************
 * Copyright © 2024, Oracle and/or its LST Counsaltacy Pvt. Ltd., All rights reserved.
 *
 * Name:            SmartBOL Shipment PDF Download REST (smartbol_shipment_pdf_download_rest.js)
 *
 * Version:         2.1.0   -   25-Nov-2024  -   PB.     -   Initial development.
 *
 * Author:          LiveStrong Technologies
 *
 * Purpose:         This script creates custom API for signed BOLs back to their respective Item Fulfillment in NetSuite.
 *
 * Script:          customscript_smartbol_ship_pdf_down_rest
 * Deploy:          customdeploy_smartbol_ship_pdf_down_rest
 *
 * Notes:
 *
 * Dependencies:
 *
 * Libraries:
 *********************************************************************************************/
/**
 * @NApiVersion 2.1
 * @NScriptType Restlet
 * @NModuleScope SameAccount
 */
define(['N/file', 'N/search', 'N/record'],
/**
 * @param{file} file
 * @param{search} search
 * @param{record} record
 */
(file, search, record) =>
{
    var strDebugTitle = "smartbol_shipment_pdf_download_rest";
    /**
     * Defines the function that is executed when a POST request is sent to a RESTlet.
     * @param {string | Object} requestBody - The HTTP request body; request body is passed as a string when request
     *     Content-Type is 'text/plain' or parsed into an Object when request Content-Type is 'application/json' (in which case
     *     the body must be a valid JSON)
     * @returns {string | Object} HTTP response body; returns a string when request Content-Type is 'text/plain'; returns an
     *     Object when request Content-Type is 'application/json' or 'application/xml'
     * @since 2015.2
     */
    const doPost = (requestBody) =>
    {
        strDebugTitle = "smartbol_shipment_pdf_download_rest (doPost)";
        log.debug({title: strDebugTitle, details: '=============== START (POST) ===============' });
        try
        {
            log.debug({title: strDebugTitle, details: "requestBody : "+JSON.stringify(requestBody) });
            if(!isValidObject(requestBody))
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: "MISSING_PAYLOAD", message: "Missing JSON payload" },
                        message: "The JSON payload must be required",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
            var rtnData = new SearchRESTlet().postFunction(requestBody);
            log.debug({title: strDebugTitle, details: '================ END (POST) ================' });
            return rtnData;
        }
        catch(err)
        {
            var rTnEr = void 0;
            rTnEr = {
                metadata: {
                    error: { code: err.name, message: err.message },
                    message: "Script Error",
                    tranid: null,
                    internalid: null
                },
                status: "Error"
            };
            log.error({ title: strDebugTitle+" Error", details: JSON.stringify(rTnEr) });
            return JSON.stringify(rTnEr);
        }
    }

    /**
     * Defines the function that is validate the Params Object value.
     * @returns {Object} returns a Object value.
     * @since 2015.2
     */
    var SearchRESTlet = (function ()
    {
        function SearchRESTlet() {
        }
        SearchRESTlet.prototype.postFunction = function (request) {
            try
            {
                var service = new SearchService();
                if((isValidString(request.fileName) && isValidString(request.fileType) && isValidString(request.fileContents)) && (isValidString(request.shipnum) || isValidString(request.bolnumber)))
                {
                    return service.attachFileFromFileCabinetToTranRecord(request.fileName, request.fileType, request.fileContents, request.shipnum, request.bolnumber);
                }
                else
                {
                    var rTnEr = void 0;
                    rTnEr = {
                        metadata: {
                            error: { code: "MISSING_PARAMETERS", message: "fileName, fileType, fileContent, and shipnum/bolnumber these parameters are required" },
                            message: "Missing Parameters",
                            tranid: null,
                            internalid: null
                        },
                        status: "Error"
                    };
                    log.error({ title: strDebugTitle+" (postFunction) Error", details: JSON.stringify(rTnEr) });
                    return JSON.stringify(rTnEr);
                }
            }
            catch (err)
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: err.name, message: err.message },
                        message: "Script Error",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (postFunction) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        };
        return SearchRESTlet;
    }());
    
    /**
     * Defines the function that is validate the Params Object value.
     * @returns {Object} returns a Object value.
     * @since 2015.2
     */
    var SearchService = (function ()
    {
        function SearchService() {
        }
        SearchService.prototype.attachFileFromFileCabinetToTranRecord = function (nFileName, nFileType, nFileContents, nShipNum, nBOLNumber)
        {
            var nSmartBOLIntegrationSetupDetails = this.getSmartBOLIntegrationSetupDetails();
            log.debug({title: strDebugTitle, details: "nSmartBOLIntegrationSetupDetails : "+JSON.stringify(nSmartBOLIntegrationSetupDetails) });
            if(nSmartBOLIntegrationSetupDetails["resFlg"] === true && nSmartBOLIntegrationSetupDetails["isactive_pdfdownload"] === true)
            {
                var nFolderID = this.getFileFolderID("SmartBOL - Signed Attachments");
                var nUploadFileID = this.uploadFileInFileCabinet(nFileName, nFileType, nFileContents, nFolderID);
                log.debug({title: strDebugTitle, details: "nFolderID : "+nFolderID+" || nUploadFileID : "+nUploadFileID });
                var nItemFulfillmentObjRecord = this.getTranRecordType(nSmartBOLIntegrationSetupDetails["smartbol_pdf_download_fields"], nShipNum, nBOLNumber);
                log.debug({title: strDebugTitle, details: "nItemFulfillmentObjRecord : "+JSON.stringify(nItemFulfillmentObjRecord) });
                if(isValidString(nUploadFileID) && isValidObject(nItemFulfillmentObjRecord))
                {
                    try
                    {
                        if((nItemFulfillmentObjRecord.type) && (nItemFulfillmentObjRecord.id))
                        {
                            record.attach({
                                record: { type: 'file', id: nUploadFileID },
                                to: { type: nItemFulfillmentObjRecord.type, id: nItemFulfillmentObjRecord.id }
                            });
                            log.debug({title: strDebugTitle, details: "File Attached Successfully" });

                            var rTnSr = void 0;
                            rTnSr = {
                                metadata: {
                                    error: null,
                                    message: "File Attached Successfully",
                                    tranid: nItemFulfillmentObjRecord.tranid,
                                    internalid: nItemFulfillmentObjRecord.id
                                },
                                status: "Success"
                            };
                            log.debug({ title: strDebugTitle, details: JSON.stringify(rTnSr) });
                            return JSON.stringify(rTnSr);
                        }
                    }
                    catch (err)
                    {
                        var rTnEr = void 0;
                        rTnEr = {
                            metadata: {
                                error: { code: err.name, message: err.message },
                                message: "Script Error",
                                tranid: null,
                                internalid: null
                            },
                            status: "Error"
                        };
                        log.error({ title: strDebugTitle+" (attachFileFromFileCabinetToTranRecord) Error", details: JSON.stringify(rTnEr) });
                        return JSON.stringify(rTnEr);
                    }
                }
                else
                {
                    if(!isValidString(nUploadFileID))
                    {
                        var rTnEr = void 0;
                        rTnEr = {
                            metadata: {
                                error: { code: "UPLOAD_FAILED", message: "Upload File Failed" },
                                message: "Upload File Failed",
                                tranid: null,
                                internalid: null
                            },
                            status: "Error"
                        };
                        log.error({ title: strDebugTitle+" (attachFileFromFileCabinetToTranRecord) Error", details: JSON.stringify(rTnEr) });
                        return JSON.stringify(rTnEr);
                    }
                    if(!isValidObject(nItemFulfillmentObjRecord))
                    {
                        var rTnEr = void 0;
                        rTnEr = {
                            metadata: {
                                error: { code: "ATTACHMENT_FAILED", message: "Attachment File Failed" },
                                message: "Attachment File Failed",
                                tranid: null,
                                internalid: null
                            },
                            status: "Error"
                        };
                        log.error({ title: strDebugTitle+" (attachFileFromFileCabinetToTranRecord) Error", details: JSON.stringify(rTnEr) });
                        return JSON.stringify(rTnEr);
                    }
                }
            }
            else
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: "INSUFFICIENT_PERMISSION", message: 'Missing PDF Download Permission, allow the "Is Active PDF Download" permission on the SmartBOL Setup page.' },
                        message: "Missing PDF Download Permission",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (attachFileFromFileCabinetToTranRecord) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        };
        SearchService.prototype.uploadFileInFileCabinet = function (nFileName, nFileType, nFileContents, nFolderID)
        {
            var nFileTypes = {
                "appcache":"APPCACHE",
                "pat":"AUTOCAD",
                "bmp":"BMPIMAGE",
                "csr":"CERTIFICATE",
                "config":"CONFIG",
                "csv":"CSV",
                "excel":"EXCEL",
                "flash":"FLASH",
                "ftl":"FREEMARKER",
                "gif":"GIFIMAGE",
                "html":"HTMLDOC",
                "icon":"ICON",
                "js":"JAVASCRIPT",
                "jpg":"JPGIMAGE",
                "json":"JSON",
                "eml":"MESSAGERFC",
                "mp3":"MP3",
                "m4a":"MPEGMOVIE",
                "mpp":"MSPROJECT",
                "pdf":"PDF",
                "pjpg":"PJPGIMAGE",
                "txt":"PLAINTEXT",
                "png":"PNGIMAGE",
                "ps":"POSTSCRIPT",
                "ppt":"POWERPOINT",
                "mov":"QUICKTIME",
                "rtf":"RTF",
                "css":"SCSS",
                "sms":"SMS",
                "svg":"SVG",
                "tar":"TAR",
                "vsdx":"VISIO",
                "htm":"WEBAPPPAGE",
                "gs":"WEBAPPSCRIPT",
                "doc":"WORD",
                "xml":"XMLDOC",
                "xsd":"XSD",
                "zip":"ZIP"
            };
            try
            {
                var nCreateFileObj = file.create({
                    name: nFileName,
                    fileType: file.Type[nFileTypes[nFileType.toLowerCase()]],
                    contents: nFileContents,
                    folder: Number(nFolderID)
                });
                var nCreatedFileID = nCreateFileObj.save();
                log.debug({ title: strDebugTitle, details: "Success! nCreatedFileID : "+nCreatedFileID });
                return nCreatedFileID;
            }
            catch (err)
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: err.name, message: err.message },
                        message: "Script Error",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (uploadFileInFileCabinet) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        };
        SearchService.prototype.getFileFolderID = function (nFolderName)
        {
            try
            {
                var rtnData = "";
                var nFolderSearchResults = search.create({
                    type: search.Type.FOLDER,
                    filters: ["name", "is", nFolderName],
                    columns: ["internalid"]
                }).run().getRange({start:0,end:1000});
                if(nFolderSearchResults.length > 0) {
                    rtnData = nFolderSearchResults[0].getValue({ name: "internalid" });
                }
                else
                {
                    var objFolderObjRecord = record.create({ type: record.Type.FOLDER, isDynamic: true });
                    objFolderObjRecord.setValue({ fieldId: "name", value: nFolderName });
                    var nFolderRecordID = objFolderObjRecord.save();
                    log.debug({ title: strDebugTitle, details: "nFolderRecordID : "+nFolderRecordID });
                    rtnData = nFolderRecordID;
                }
                return rtnData;
            }
            catch (err)
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: err.name, message: err.message },
                        message: "Script Error",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (uploadFileInFileCabinet) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        }
        SearchService.prototype.getTranRecordType = function (nSmartBOLPDFDownloadFields, nShipNum, nBOLNumber)
        {
            try
            {
                var rtnData = {};
                var myFilter = [];
                var nSearchRecordType = "";
                var nFilterNameFields = { "ns_field_id": "" };
                if(nSmartBOLPDFDownloadFields.length > 0)
                {
                    for(var f=0; f<nSmartBOLPDFDownloadFields.length; f++)
                    {
                        var nNetSuiteFieldID = nSmartBOLPDFDownloadFields[f].custpage_smartbol_sig_pdf_down_ns_fields;
                        if(isValidString(nNetSuiteFieldID))
                        {
                            nSearchRecordType = nNetSuiteFieldID.toString().split("___")[0];
                            if(nNetSuiteFieldID.toString().split("___").length == 3) {
                                nFilterNameFields["ns_field_id"] = nNetSuiteFieldID.toString().split("___")[2];
                            }
                            if(nNetSuiteFieldID.toString().split("___").length == 2) {
                                nFilterNameFields["ns_field_id"] = nNetSuiteFieldID.toString().split("___")[1];
                            }
                        }
                    }
                }
                if(isValidString(nFilterNameFields["ns_field_id"]))
                {
                    if(isValidString(nShipNum)) {
                        myFilter.push([nFilterNameFields["ns_field_id"], "is", nShipNum])
                    }
                    else if(isValidString(nBOLNumber)) {
                        myFilter.push([nFilterNameFields["ns_field_id"], "is", nBOLNumber])
                    }
                }
                log.debug({ title: strDebugTitle, details: "myFilter ("+myFilter.length+") : "+JSON.stringify(myFilter) });
                if((myFilter.length > 0) && (isValidString(nSearchRecordType)))
                {
                    var nTransactionSearchObj = search.create({
                        type: nSearchRecordType,
                        filters: myFilter,
                        columns:
                        [
                            search.createColumn({ name: "internalid", sort: search.Sort.ASC, label: "Internal ID" }),
                            search.createColumn({ name: "externalid", label: "External ID" }),
                            search.createColumn({ name: "type", label: "Type" }),
                            search.createColumn({ name: "recordtype", label: "Record Type" }),
                            search.createColumn({ name: "tranid", label: "Document Number" })
                        ]
                    });
                    var nSearchResults = nTransactionSearchObj.run().getRange({start:0,end:1000});
                    log.debug({ title: strDebugTitle, details: "nSearchResults (Transaction) : "+nSearchResults.length });
                    if(nSearchResults.length > 0 )
                    {
                        rtnData["id"] = nSearchResults[0].getValue({ name: "internalid" });
                        rtnData["type"] = nSearchResults[0].getValue({ name: "recordtype" });
                        rtnData["tranid"] = nSearchResults[0].getValue({ name: "tranid" });
                    }
                }
                return rtnData;
            }
            catch (err)
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: err.name, message: err.message },
                        message: "Script Error",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (getTranRecordType) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        };
        SearchService.prototype.getSmartBOLIntegrationSetupDetails = function ()
        {
            try
            {
                var rtnData = { "resFlg": false, "isactive_pdfdownload": "", "smartbol_pdf_download_fields": {} };
                var nSmartBOLIntegrationSetupSearchResults = search.create({
                    type: "customrecord_smartbol_integration_setup",
                    filters: ["isinactive","is","F"],
                    columns:
                    [
                        search.createColumn({ name: "internalid", sort: search.Sort.DESC, label: "Internal ID" }),
                        search.createColumn({name: "custrecord_smartbol_active_pdf_download", label: "Is Active PDF Download"}),
                        search.createColumn({name: "custrecord_smartbol_shipment_up_fields", label: "SmartBOL Shipment Upload Fields"})
                    ]
                }).run().getRange({start:0,end:1000});
                log.debug({ title: strDebugTitle, details: "nSmartBOLIntegrationSetupSearchResults : "+nSmartBOLIntegrationSetupSearchResults.length });
                if(nSmartBOLIntegrationSetupSearchResults.length > 0)
                {
                    rtnData["resFlg"] = true;
                    rtnData["isactive_pdfdownload"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_active_pdf_download" });
                    if(isValidString(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_shipment_up_fields" })))
                    {
                        var nSmartBOLPDFDownloadFields = JSON.parse(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_shipment_up_fields" }));
                        if(nSmartBOLPDFDownloadFields["pdf_download_fields"]) {
                            rtnData["smartbol_pdf_download_fields"] = nSmartBOLPDFDownloadFields["pdf_download_fields"];
                        }
                    }
                }
                return rtnData;
            }
            catch(err)
            {
                var rTnEr = void 0;
                rTnEr = {
                    metadata: {
                        error: { code: err.name, message: err.message },
                        message: "Script Error",
                        tranid: null,
                        internalid: null
                    },
                    status: "Error"
                };
                log.error({ title: strDebugTitle+" (getSmartBOLIntegrationSetupDetails) Error", details: JSON.stringify(rTnEr) });
                return JSON.stringify(rTnEr);
            }
        };
        return SearchService;
    }());

    /**
     * Defines the function that is validate the Params Object value.
     * @returns {Boolean} returns a boolean value.
     * @since 2015.2
     */
    const isValidObject = (objValue) =>
    {
        if((isValidString(objValue)) && (Object.keys(objValue).length > 0))
            return true;
        else
            return false;
    }

    /**
     * Defines the function that is validate the Params string value.
     * @returns {Boolean} returns a boolean value.
     * @since 2015.2
     */
    const isValidString = (value) =>
    {
        if (value != 'null' && value != null && value != '' && value != ' ' && value != undefined && value != 'undefined' && value != 'NaN' && value != NaN)
            return true;
        else
            return false;
    }
    return {
        post: doPost
    }
});