/*********************************************************************************************
 * Copyright © 2024, Oracle and/or its LST Counsaltacy Pvt. Ltd., All rights reserved.
 *
 * Name:            SmartBOL Setup SU (smartbol_setup_su.js)
 *
 * Version:         1.0.0   -   15-Jan-2024  -   PB.     -   Initial development.
 *                  2.0.0   -   20-Nov-2024  -   PB.     -   Adding new features.
 *                  3.0.0   -   28-Nov-2024  -   PB.     -   Adding new features.
 *                  4.0.0   -   10-Feb-2025  -   PB.     -   Adding new features.
 *                  5.0.0   -   05-Mar-2025  -   PB.     -   Adding new features.
 *
 * Author:          LiveStrong Technologies
 *
 * Purpose:         This script is used to display the SmartBOL Setup to the client.
 *
 * Script:          customscript_smartbol_setup_su
 * Deploy:          customdeploy_smartbol_setup_su
 *
 * Notes:
 *
 * Dependencies:
 * 
 * Libraries:
 *********************************************************************************************/
/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 * @NModuleScope Public
 */
var nSmartBOLShipmentUploadFields = {
    "shipment_header_fields": {
        "shipnum": { "id": "shipnum", "label": "Shipment number", "req": "Yes", "max_size": "20", "ns_value": "itemfulfillment___tranid" },
        "bolnumber": { "id": "bolnumber", "label": "Bill of lading number", "req": "Yes", "max_size": "17", "ns_value": "itemfulfillment___id" },
        "srclocation": { "id": "srclocation", "label": "Warehouse / Distribution Center Code", "req": "No", "max_size": "5", "ns_value": "itemfulfillment___item___location" },
        "shipdate": { "id": "shipdate", "label": "Shipment date", "req": "No", "max_size": "Date", "ns_value": "itemfulfillment___trandate" },
        "shiptype": { "id": "shiptype", "label": "Shipment Type code. [V - VICS]", "req": "No", "max_size": "4", "ns_value": "" },
        "apptmnt": { "id": "apptmnt", "label": "Appointment number", "req": "No", "max_size": "20", "ns_value": "" },
        "apptmntdate": { "id": "apptmntdate", "label": "Scheduled appointment time", "req": "No", "max_size": "Date", "ns_value": "" },
        "active": { "id": "active", "label": "Y or blank. Sets shipment to active for signing", "req": "No", "max_size": "1", "ns_value": "" },
        "dock": { "id": "dock", "label": "Dock / Door number", "req": "No", "max_size": "5", "ns_value": "" },
        "ucc": { "id": "ucc", "label": "UCC for VICS", "req": "No", "max_size": "10", "ns_value": "" },
        "vicsbol": { "id": "vicsbol", "label": "Y/N - VICS BOL. Not used with PDF", "req": "No", "max_size": "1", "ns_value": "" },
        "masterbol": { "id": "masterbol", "label": "S, M or U - Single, Master or Underlying. Used only when master BOL# is used.", "req": "No", "max_size": "1", "ns_value": "" },
        "masterbolnum": { "id": "masterbolnum", "label": "Master BOL Number. Ignored when BOL is single", "req": "No", "max_size": "17", "ns_value": "" },
        "loadnum": { "id": "loadnum", "label": "Load number", "req": "No", "max_size": "20", "ns_value": "" },
        "delvnum": { "id": "delvnum", "label": "Delivery number", "req": "No", "max_size": "20", "ns_value": "" },
        "scac": { "id": "scac", "label": "SCAC code", "req": "No", "max_size": "5", "ns_value": "" },
        "carriername": { "id": "carriername", "label": "Carrier name", "req": "No", "max_size": "20", "ns_value": "customer___shippingcarrier" },
        "pronumber": { "id": "pronumber", "label": "PRO#", "req": "No", "max_size": "17", "ns_value": "" },
        "chargeterms": { "id": "chargeterms", "label": "0-Prepaid, 1-Collect, 2-Third Party", "req": "No", "max_size": "20", "ns_value": "" },
        "trailernumber": { "id": "trailernumber", "label": "Trailer number", "req": "No", "max_size": "20", "ns_value": "" },
        "sealnumber": { "id": "sealnumber", "label": "Seal number", "req": "No", "max_size": "20", "ns_value": "" },
        "stopnum": { "id": "stopnum", "label": "Stop number", "req": "No", "max_size": "N", "ns_value": "" },
        "location": { "id": "location", "label": "Location code for VICS", "req": "No", "max_size": "20", "ns_value": "" },
        "spinstr": { "id": "spinstr", "label": "Special instructions", "req": "No", "max_size": "400", "ns_value": "" },
        "hmcontact": { "id": "hmcontact", "label": "HazMat Contact / Contract / Phone. This can also be specified at system settings of SmartBOL", "req": "No", "max_size": "250", "ns_value": "" },
        "trailerloaded": { "id": "trailerloaded", "label": "Trailer Loaded: 0-By Shipper, 1-By Driver", "req": "No", "max_size": "1", "ns_value": "" },
        "freightcounted": { "id": "freightcounted", "label": "Freight counted - 0 - By Shipper, 1 - By Driver (Pallets)and 2 - By driver (Pkgs)", "req": "No", "max_size": "1", "ns_value": "" },
        "addlhdrinfo": { "id": "addlhdrinfo", "label": "Additional Instructions", "req": "No", "max_size": "250", "ns_value": "" },
        "weightuom": { "id": "weightuom", "label": "L-Lbs, K-Kgs", "req": "No", "max_size": "1", "ns_value": "" },
        "hdrfld1": { "id": "hdrfld1", "label": "Additional info fields 1", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld2": { "id": "hdrfld2", "label": "Additional info fields 2", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld3": { "id": "hdrfld3", "label": "Additional info fields 3", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld4": { "id": "hdrfld4", "label": "Additional info fields 4", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld5": { "id": "hdrfld5", "label": "Additional info fields 5", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld6": { "id": "hdrfld6", "label": "Additional info fields 6", "req": "No", "max_size": "50", "ns_value": "" },
        "email": { "id": "email", "label": "Comma separated email list for automated email process", "req": "No", "max_size": "1", "ns_value": "" }
    },
    "shipper_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "company___companyname" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "company___address___addr1" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "company___address___addr2" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "company___address___city" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "company___address___state" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "company___address___zip" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "company___address___country" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "consignee_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "itemfulfillment___shipping_address___addressee" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "itemfulfillment___shipping_address___addr1" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "itemfulfillment___shipping_address___addr2" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "itemfulfillment___shipping_address___city" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "itemfulfillment___shipping_address___state" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "itemfulfillment___shipping_address___zip" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "itemfulfillment___shipping_address___country" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "itemfulfillment___shipping_address___attention" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "bill_to_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "shipment_line_item_fields": {
        "ponum": { "id": "ponum", "label": "PO number", "req": "No", "max_size": "30", "ns_value": "" },
        "salesorder": { "id": "salesorder", "label": "SO number", "req": "No", "max_size": "30", "ns_value": "salesorder___tranid" },
        "invoice": { "id": "invoice", "label": "Invoice", "req": "No", "max_size": "30", "ns_value": "" },
        "productid": { "id": "productid", "label": "Product ID", "req": "No", "max_size": "20", "ns_value": "itemfulfillment___item___itemname" },
        "linedescription": { "id": "linedescription", "label": "Line item description", "req": "No", "max_size": "250", "ns_value": "itemfulfillment___item___itemdescription" },
        "altdescription": { "id": "altdescription", "label": "Alternate description", "req": "No", "max_size": "250", "ns_value": "" },
        "units": { "id": "units", "label": "Handling Units", "req": "No", "max_size": "N", "ns_value": "itemfulfillment___item___quantity" },
        "unittype": { "id": "unittype", "label": "Unit type [PLT, CTN]", "req": "No", "max_size": "20", "ns_value": "" },
        "packages": { "id": "packages", "label": "Packages", "req": "No", "max_size": "N", "ns_value": "" },
        "packagetype": { "id": "packagetype", "label": "Package type", "req": "No", "max_size": "20", "ns_value": "" },
        "pkgwt": { "id": "pkgwt", "label": "PKGWT", "req": "No", "max_size": "20", "ns_value": "" },
        "palletslip": { "id": "palletslip", "label": "Pallet/Slip [VICS][Y,N or blank]", "req": "No", "max_size": "1", "ns_value": "" },
        "nmfc": { "id": "nmfc", "label": "NMFC", "req": "No", "max_size": "12", "ns_value": "" },
        "freightclass": { "id": "freightclass", "label": "Freight class", "req": "No", "max_size": "5", "ns_value": "" },
        "weight": { "id": "weight", "label": "Gross Weight", "req": "No", "max_size": "N", "ns_value": "itemweight" },
        "netweight": { "id": "netweight", "label": "Net Weight", "req": "No", "max_size": "N", "ns_value": "" },
        "tareweight": { "id": "tareweight", "label": "Tare Weight", "req": "No", "max_size": "N", "ns_value": "" },
        "cubes": { "id": "cubes", "label": "Cubes", "req": "No", "max_size": "N", "ns_value": "" },
        "lot": { "id": "lot", "label": "Lot number", "req": "No", "max_size": "20", "ns_value": "" },
        "additionalinfo": { "id": "additionalinfo", "label": "Additional info [VICS]", "req": "No", "max_size": "40", "ns_value": "" },
        "dest": { "id": "dest", "label": "Destination", "req": "No", "max_size": "20", "ns_value": "" },
        "potype": { "id": "potype", "label": "PO Type", "req": "No", "max_size": "20", "ns_value": "" },
        "dept": { "id": "dept", "label": "Department", "req": "No", "max_size": "20", "ns_value": "" },
        "mabd": { "id": "mabd", "label": "MABD", "req": "No", "max_size": "20", "ns_value": "" },
        "hazard": { "id": "hazard", "label": "Blank or X", "req": "No", "max_size": "1", "ns_value": "" },
        "hmclass": { "id": "hmclass", "label": "HazMat Class", "req": "No", "max_size": "10", "ns_value": "" },
        "dtlfld1": { "id": "dtlfld1", "label": "Line item fields 1", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld2": { "id": "dtlfld2", "label": "Line item fields 2", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld3": { "id": "dtlfld3", "label": "Line item fields 3", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld4": { "id": "dtlfld4", "label": "Line item fields 4", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld5": { "id": "dtlfld5", "label": "Line item fields 5", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld6": { "id": "dtlfld6", "label": "Line item fields 6", "req": "No", "max_size": "50", "ns_value": "" }
    },
    "salesord_shipment_header_fields": {
        "shipnum": { "id": "shipnum", "label": "Shipment number", "req": "Yes", "max_size": "20", "ns_value": "salesorder___tranid" },
        "bolnumber": { "id": "bolnumber", "label": "Bill of lading number", "req": "Yes", "max_size": "17", "ns_value": "salesorder___id" },
        "srclocation": { "id": "srclocation", "label": "Warehouse / Distribution Center Code", "req": "No", "max_size": "5", "ns_value": "salesorder___item___location" },
        "shipdate": { "id": "shipdate", "label": "Shipment date", "req": "No", "max_size": "Date", "ns_value": "salesorder___trandate" },
        "shiptype": { "id": "shiptype", "label": "Shipment Type code. [V - VICS]", "req": "No", "max_size": "4", "ns_value": "" },
        "apptmnt": { "id": "apptmnt", "label": "Appointment number", "req": "No", "max_size": "20", "ns_value": "" },
        "apptmntdate": { "id": "apptmntdate", "label": "Scheduled appointment time", "req": "No", "max_size": "Date", "ns_value": "" },
        "active": { "id": "active", "label": "Y or blank. Sets shipment to active for signing", "req": "No", "max_size": "1", "ns_value": "" },
        "dock": { "id": "dock", "label": "Dock / Door number", "req": "No", "max_size": "5", "ns_value": "" },
        "ucc": { "id": "ucc", "label": "UCC for VICS", "req": "No", "max_size": "10", "ns_value": "" },
        "vicsbol": { "id": "vicsbol", "label": "Y/N - VICS BOL. Not used with PDF", "req": "No", "max_size": "1", "ns_value": "" },
        "masterbol": { "id": "masterbol", "label": "S, M or U - Single, Master or Underlying. Used only when master BOL# is used.", "req": "No", "max_size": "1", "ns_value": "" },
        "masterbolnum": { "id": "masterbolnum", "label": "Master BOL Number. Ignored when BOL is single", "req": "No", "max_size": "17", "ns_value": "" },
        "loadnum": { "id": "loadnum", "label": "Load number", "req": "No", "max_size": "20", "ns_value": "" },
        "delvnum": { "id": "delvnum", "label": "Delivery number", "req": "No", "max_size": "20", "ns_value": "" },
        "scac": { "id": "scac", "label": "SCAC code", "req": "No", "max_size": "5", "ns_value": "" },
        "carriername": { "id": "carriername", "label": "Carrier name", "req": "No", "max_size": "20", "ns_value": "customer___shippingcarrier" },
        "pronumber": { "id": "pronumber", "label": "PRO#", "req": "No", "max_size": "17", "ns_value": "" },
        "chargeterms": { "id": "chargeterms", "label": "0-Prepaid, 1-Collect, 2-Third Party", "req": "No", "max_size": "20", "ns_value": "" },
        "trailernumber": { "id": "trailernumber", "label": "Trailer number", "req": "No", "max_size": "20", "ns_value": "" },
        "sealnumber": { "id": "sealnumber", "label": "Seal number", "req": "No", "max_size": "20", "ns_value": "" },
        "stopnum": { "id": "stopnum", "label": "Stop number", "req": "No", "max_size": "N", "ns_value": "" },
        "location": { "id": "location", "label": "Location code for VICS", "req": "No", "max_size": "20", "ns_value": "" },
        "spinstr": { "id": "spinstr", "label": "Special instructions", "req": "No", "max_size": "400", "ns_value": "" },
        "hmcontact": { "id": "hmcontact", "label": "HazMat Contact / Contract / Phone. This can also be specified at system settings of SmartBOL", "req": "No", "max_size": "250", "ns_value": "" },
        "trailerloaded": { "id": "trailerloaded", "label": "Trailer Loaded: 0-By Shipper, 1-By Driver", "req": "No", "max_size": "1", "ns_value": "" },
        "freightcounted": { "id": "freightcounted", "label": "Freight counted - 0 - By Shipper, 1 - By Driver (Pallets)and 2 - By driver (Pkgs)", "req": "No", "max_size": "1", "ns_value": "" },
        "addlhdrinfo": { "id": "addlhdrinfo", "label": "Additional Instructions", "req": "No", "max_size": "250", "ns_value": "" },
        "weightuom": { "id": "weightuom", "label": "L-Lbs, K-Kgs", "req": "No", "max_size": "1", "ns_value": "" },
        "hdrfld1": { "id": "hdrfld1", "label": "Additional info fields 1", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld2": { "id": "hdrfld2", "label": "Additional info fields 2", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld3": { "id": "hdrfld3", "label": "Additional info fields 3", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld4": { "id": "hdrfld4", "label": "Additional info fields 4", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld5": { "id": "hdrfld5", "label": "Additional info fields 5", "req": "No", "max_size": "50", "ns_value": "" },
        "hdrfld6": { "id": "hdrfld6", "label": "Additional info fields 6", "req": "No", "max_size": "50", "ns_value": "" },
        "email": { "id": "email", "label": "Comma separated email list for automated email process", "req": "No", "max_size": "1", "ns_value": "" }
    },
    "salesord_shipper_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "company___companyname" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "company___address___addr1" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "company___address___addr2" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "company___address___city" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "company___address___state" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "company___address___zip" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "company___address___country" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "salesord_consignee_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "salesorder___shipping_address___addressee" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "salesorder___shipping_address___addr1" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "salesorder___shipping_address___addr2" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "salesorder___shipping_address___city" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "salesorder___shipping_address___state" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "salesorder___shipping_address___zip" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "salesorder___shipping_address___country" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "salesorder___shipping_address___attention" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "salesord_bill_to_address_block": {
        "addressid": { "id": "addressid", "label": "Address id", "req": "No", "max_size": "20", "ns_value": "" },
        "companyname": { "id": "companyname", "label": "Name of the company", "req": "No", "max_size": "50", "ns_value": "" },
        "addressline1": { "id": "addressline1", "label": "Address line 1", "req": "No", "max_size": "50", "ns_value": "" },
        "addressline2": { "id": "addressline2", "label": "Address line 2", "req": "No", "max_size": "50", "ns_value": "" },
        "city": { "id": "city", "label": "City", "req": "No", "max_size": "35", "ns_value": "" },
        "state": { "id": "state", "label": "State code", "req": "No", "max_size": "35", "ns_value": "" },
        "zip": { "id": "zip", "label": "Zip code", "req": "No", "max_size": "11", "ns_value": "" },
        "country": { "id": "country", "label": "Country", "req": "No", "max_size": "50", "ns_value": "" },
        "attention": { "id": "attention", "label": "Attention [used for consignee]", "req": "No", "max_size": "60", "ns_value": "" },
        "account": { "id": "account", "label": "Account code", "req": "No", "max_size": "35", "ns_value": "" }
    },
    "salesord_shipment_line_item_fields": {
        "ponum": { "id": "ponum", "label": "PO number", "req": "No", "max_size": "30", "ns_value": "" },
        "salesorder": { "id": "salesorder", "label": "SO number", "req": "No", "max_size": "30", "ns_value": "salesorder___tranid" },
        "invoice": { "id": "invoice", "label": "Invoice", "req": "No", "max_size": "30", "ns_value": "" },
        "productid": { "id": "productid", "label": "Product ID", "req": "No", "max_size": "20", "ns_value": "salesorder___item___item" },
        "linedescription": { "id": "linedescription", "label": "Line item description", "req": "No", "max_size": "250", "ns_value": "salesorder___item___description" },
        "altdescription": { "id": "altdescription", "label": "Alternate description", "req": "No", "max_size": "250", "ns_value": "" },
        "units": { "id": "units", "label": "Handling Units", "req": "No", "max_size": "N", "ns_value": "salesorder___item___quantity" },
        "unittype": { "id": "unittype", "label": "Unit type [PLT, CTN]", "req": "No", "max_size": "20", "ns_value": "" },
        "packages": { "id": "packages", "label": "Packages", "req": "No", "max_size": "N", "ns_value": "" },
        "packagetype": { "id": "packagetype", "label": "Package type", "req": "No", "max_size": "20", "ns_value": "" },
        "pkgwt": { "id": "pkgwt", "label": "PKGWT", "req": "No", "max_size": "20", "ns_value": "" },
        "palletslip": { "id": "palletslip", "label": "Pallet/Slip [VICS][Y,N or blank]", "req": "No", "max_size": "1", "ns_value": "" },
        "nmfc": { "id": "nmfc", "label": "NMFC", "req": "No", "max_size": "12", "ns_value": "" },
        "freightclass": { "id": "freightclass", "label": "Freight class", "req": "No", "max_size": "5", "ns_value": "" },
        "weight": { "id": "weight", "label": "Gross Weight", "req": "No", "max_size": "N", "ns_value": "itemweight" },
        "netweight": { "id": "netweight", "label": "Net Weight", "req": "No", "max_size": "N", "ns_value": "" },
        "tareweight": { "id": "tareweight", "label": "Tare Weight", "req": "No", "max_size": "N", "ns_value": "" },
        "cubes": { "id": "cubes", "label": "Cubes", "req": "No", "max_size": "N", "ns_value": "" },
        "lot": { "id": "lot", "label": "Lot number", "req": "No", "max_size": "20", "ns_value": "" },
        "additionalinfo": { "id": "additionalinfo", "label": "Additional info [VICS]", "req": "No", "max_size": "40", "ns_value": "" },
        "dest": { "id": "dest", "label": "Destination", "req": "No", "max_size": "20", "ns_value": "" },
        "potype": { "id": "potype", "label": "PO Type", "req": "No", "max_size": "20", "ns_value": "" },
        "dept": { "id": "dept", "label": "Department", "req": "No", "max_size": "20", "ns_value": "" },
        "mabd": { "id": "mabd", "label": "MABD", "req": "No", "max_size": "20", "ns_value": "" },
        "hazard": { "id": "hazard", "label": "Blank or X", "req": "No", "max_size": "1", "ns_value": "" },
        "hmclass": { "id": "hmclass", "label": "HazMat Class", "req": "No", "max_size": "10", "ns_value": "" },
        "dtlfld1": { "id": "dtlfld1", "label": "Line item fields 1", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld2": { "id": "dtlfld2", "label": "Line item fields 2", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld3": { "id": "dtlfld3", "label": "Line item fields 3", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld4": { "id": "dtlfld4", "label": "Line item fields 4", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld5": { "id": "dtlfld5", "label": "Line item fields 5", "req": "No", "max_size": "50", "ns_value": "" },
        "dtlfld6": { "id": "dtlfld6", "label": "Line item fields 6", "req": "No", "max_size": "50", "ns_value": "" }
    },
    "pdf_download_fields": {
        "shipnum": { "id": "shipnum", "label": "Shipment number", "req": "Yes", "max_size": "20", "ns_value": "" },
        "bolnumber": { "id": "bolnumber", "label": "Bill of lading number", "req": "Yes", "max_size": "17", "ns_value": "" }
    }
};
define(['N/https', 'N/search', 'N/record', 'N/runtime', 'N/ui/serverWidget'],
/**
 * @param {https} https
 * @param {search} search
 * @param {record} record
 * @param {runtime} runtime
 * @param {serverWidget} serverWidget
**/
function(https, search, record, runtime, serverWidget)
{
    var strDebugTitle = 'smartbol_setup_su';

    /**
     * Definition of the Suitelet script trigger point.
     *
     * @param {Object} context
     * @param {ServerRequest} context.request - Encapsulation of the incoming request
     * @param {ServerResponse} context.response - Encapsulation of the Suitelet response
     * @Since 2015.2
    **/
    function onRequest(context)
    {
        try
        {
            log.debug({title: strDebugTitle, details: '=============== START ===============' });

            var request = context.request;
            var response = context.response;
            var nUserObj = runtime.getCurrentUser();
            var scriptObj = runtime.getCurrentScript();
            var nCurrentUserId = nUserObj.id;
            var nUserRoleId = nUserObj.role;
            var nUserName = nUserObj.name;
            if(request.method === 'GET')
            {
                log.debug({title: strDebugTitle, details: "nCurrentUserId : "+nCurrentUserId+" || nUserRoleId : "+nUserRoleId+" || nUserName : "+nUserName });
                var nSmartBOLIntegrationSetupDetails = getSmartBOLIntegrationSetupDetails();
                var nNetSuiteShipmentFields = getNetSuiteShipmentFields();
                var nNetSuiteBodyFields = nNetSuiteShipmentFields["body_fields"];
                var nNetSuiteLineFields = nNetSuiteShipmentFields["line_fields"];
                var nListOfNetSuiteFields = getListOfNetSuiteFields(nNetSuiteBodyFields, nNetSuiteLineFields);
                var nListOfNetSuiteAddressFields = getListOfNetSuiteAddressFields(nNetSuiteLineFields);
                log.debug({ title: strDebugTitle, details: "nListOfNetSuiteFields : "+nListOfNetSuiteFields.length+" || nListOfNetSuiteAddressFields : "+nListOfNetSuiteAddressFields.length });
                var nListOfAllNetSuiteFields = getListOfAllNetSuiteFields(nListOfNetSuiteFields, nListOfNetSuiteAddressFields);
                log.debug({ title: strDebugTitle, details: "nListOfAllNetSuiteFields : "+nListOfAllNetSuiteFields.length });

                var nForm = serverWidget.createForm({ title: "SmartBOL Setup" });

                //Integration Setup
                nForm.addFieldGroup({ id : "custpage_group_smartbol_integration_setup", label : "Integration Setup" });

                var nIsActivePDFDownload = nForm.addField({ id : "custpage_smartbol_active_pdf_download", type : serverWidget.FieldType.CHECKBOX, label : "Is Active PDF Download", container : "custpage_group_smartbol_integration_setup" });
                log.debug({title: strDebugTitle, details: "isactive_pdfdownload : "+nSmartBOLIntegrationSetupDetails["isactive_pdfdownload"] });
                if(nSmartBOLIntegrationSetupDetails["isactive_pdfdownload"] === true) {
                    nIsActivePDFDownload.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["isactive_pdfdownload"] === false) {
                    nIsActivePDFDownload.defaultValue = "F";
                }

                var nAccountType = nForm.addField({ id : "custpage_smartbol_account_type", type : serverWidget.FieldType.SELECT, label : "Account Type", container : "custpage_group_smartbol_integration_setup" });
                nAccountType.isMandatory = true;
                nAccountType.setHelpText({ help : "Select your Account Type." });
                nAccountType.addSelectOption({ value: "1", text: "Production" });
                nAccountType.addSelectOption({ value: "2", text: "Sandbox" });
                if(nSmartBOLIntegrationSetupDetails["smartbol_account_type"]) {
                    nAccountType.defaultValue = nSmartBOLIntegrationSetupDetails["smartbol_account_type"];
                } else {
                    nAccountType.defaultValue = "2";
                }

                var nIntegrationSID = nForm.addField({ id : "custpage_smartbol_integration_sid", type : serverWidget.FieldType.TEXT, label : "SmartBOL Integration SID", container : "custpage_group_smartbol_integration_setup" });
                nIntegrationSID.isMandatory = true;
                nIntegrationSID.setHelpText({ help : "Enter your SmartBOL's integration sid." });
                if(nSmartBOLIntegrationSetupDetails["smartbol_integration_sid"]) {
                    nIntegrationSID.defaultValue = nSmartBOLIntegrationSetupDetails["smartbol_integration_sid"];
                }
                nIntegrationSID.updateBreakType({
                    breakType : serverWidget.FieldBreakType.STARTCOL
                });

                var nIntegrationKEY = nForm.addField({ id : "custpage_smartbol_integration_key", type : serverWidget.FieldType.TEXT, label : "SmartBOL Integration KEY", container : "custpage_group_smartbol_integration_setup" });
                nIntegrationKEY.isMandatory = true;
                nIntegrationKEY.setHelpText({ help : "Enter your SmartBOL's integration key." });
                if(nSmartBOLIntegrationSetupDetails["smartbol_integration_key"]) {
                    nIntegrationKEY.defaultValue = nSmartBOLIntegrationSetupDetails["smartbol_integration_key"];
                }

                // Item Fulfillment Setup
                nForm.addFieldGroup({ id: 'custpage_group_smartbol_if_setup', label: 'Item Fulfillment Setup' });

                var nIsActiveFulfillShipmentUpload = nForm.addField({ id : "custpage_smartbol_activeshipmentupload", type : serverWidget.FieldType.CHECKBOX, label : "Is Active Shipment Upload", container : "custpage_group_smartbol_if_setup" });
                log.debug({title: strDebugTitle, details: "isactive_fulfill_shipmentupload : "+nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload"] });
                if(nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload"] === true) {
                    nIsActiveFulfillShipmentUpload.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload"] === false) {
                    nIsActiveFulfillShipmentUpload.defaultValue = "F";
                } else {
                    nIsActiveFulfillShipmentUpload.defaultValue = "T";
                }

                var nIsActiveFulfillShipmentUploadBtn = nForm.addField({ id : "custpage_smartbol_activeshipmentupload_btn", type : serverWidget.FieldType.CHECKBOX, label : "Is Active Shipment Upload (Button Trigger)", container : "custpage_group_smartbol_if_setup" });
                log.debug({title: strDebugTitle, details: "isactive_fulfill_shipmentupload_btn : "+nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload_btn"] });
                if(nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload_btn"] === true) {
                    nIsActiveFulfillShipmentUploadBtn.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["isactive_fulfill_shipmentupload_btn"] === false) {
                    nIsActiveFulfillShipmentUploadBtn.defaultValue = "F";
                } else {
                    nIsActiveFulfillShipmentUploadBtn.defaultValue = "T";
                }

                var nHidePopupFulfillResponse = nForm.addField({ id : "custpage_smartbol_hide_popup_response", type : serverWidget.FieldType.CHECKBOX, label : "Hide In Popup Response", container : "custpage_group_smartbol_if_setup" });
                log.debug({title: strDebugTitle, details: "hide_fulfill_popupresponse : "+nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse"] });
                if(nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse"] === true) {
                    nHidePopupFulfillResponse.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse"] === false) {
                    nHidePopupFulfillResponse.defaultValue = "F";
                }

                var nHidePopupFulfillResponseBtn = nForm.addField({ id : "custpage_smartbol_hide_popup_response_btn", type : serverWidget.FieldType.CHECKBOX, label : "Hide In Popup Response (Button Trigger)", container : "custpage_group_smartbol_if_setup" });
                log.debug({title: strDebugTitle, details: "hide_fulfill_popupresponse_btn : "+nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse_btn"] });
                if(nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse_btn"] === true) {
                    nHidePopupFulfillResponseBtn.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["hide_fulfill_popupresponse_btn"] === false) {
                    nHidePopupFulfillResponseBtn.defaultValue = "F";
                }

                // Sales Order Setup
                nForm.addFieldGroup({ id: 'custpage_group_smartbol_so_setup', label: 'Sales Order Setup' });

                var nIsActiveSalesOrdShipmentUpload = nForm.addField({ id : "custpage_smartbol_salesord_activeshipmentupload", type : serverWidget.FieldType.CHECKBOX, label : "Is Active Shipment Upload", container : "custpage_group_smartbol_so_setup" });
                log.debug({title: strDebugTitle, details: "isactive_salesord_shipmentupload : "+nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload"] });
                if(nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload"] === true) {
                    nIsActiveSalesOrdShipmentUpload.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload"] === false) {
                    nIsActiveSalesOrdShipmentUpload.defaultValue = "F";
                } else {
                    nIsActiveSalesOrdShipmentUpload.defaultValue = "T";
                }

                var nIsActiveSalesOrdShipmentUploadBtn = nForm.addField({ id : "custpage_smartbol_salesord_activeshipmentupload_btn", type : serverWidget.FieldType.CHECKBOX, label : "Is Active Shipment Upload (Button Trigger)", container : "custpage_group_smartbol_so_setup" });
                log.debug({title: strDebugTitle, details: "isactive_salesord_shipmentupload_btn : "+nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload_btn"] });
                if(nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload_btn"] === true) {
                    nIsActiveSalesOrdShipmentUploadBtn.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["isactive_salesord_shipmentupload_btn"] === false) {
                    nIsActiveSalesOrdShipmentUploadBtn.defaultValue = "F";
                } else {
                    nIsActiveSalesOrdShipmentUploadBtn.defaultValue = "T";
                }

                var nHideSalesOrdPopupResponse = nForm.addField({ id : "custpage_smartbol_salesord_hide_popup_response", type : serverWidget.FieldType.CHECKBOX, label : "Hide In Popup Response", container : "custpage_group_smartbol_so_setup" });
                log.debug({title: strDebugTitle, details: "hide_salesord_popupresponse : "+nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse"] });
                if(nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse"] === true) {
                    nHideSalesOrdPopupResponse.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse"] === false) {
                    nHideSalesOrdPopupResponse.defaultValue = "F";
                }

                var nHideSalesOrdPopupResponseBtn = nForm.addField({ id : "custpage_smartbol_salesord_hide_popup_response_btn", type : serverWidget.FieldType.CHECKBOX, label : "Hide In Popup Response (Button Trigger)", container : "custpage_group_smartbol_so_setup" });
                log.debug({title: strDebugTitle, details: "hide_salesord_popupresponse_btn : "+nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse_btn"] });
                if(nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse_btn"] === true) {
                    nHideSalesOrdPopupResponseBtn.defaultValue = "T";
                } else if(nSmartBOLIntegrationSetupDetails["hide_salesord_popupresponse_btn"] === false) {
                    nHideSalesOrdPopupResponseBtn.defaultValue = "F";
                }

                // Item Fulfillment (Field Mapping) Tab

                var nItemFulfillmentTab = nForm.addTab({ id : "custpage_tab_smartbol_fulfill", label : "Item Fulfillment (Field Mapping)" });
                var nFulfillShipmentDetailsSubTab = nForm.addSubtab({ id: "custpage_subtab_smartbol_fulfill_shipment_details", label: "Shipment Details", tab: "custpage_tab_smartbol_fulfill" });
                var nFulfillShipmentDetailsSublist = nForm.addSublist({ id: "custpage_list_smartbol_shipment_details", type: serverWidget.SublistType.LIST, label: "Shipment Details", tab: "custpage_subtab_smartbol_fulfill_shipment_details" });
                var nFulfillShipmentDetailFields = nFulfillShipmentDetailsSublist.addField({ id: "custpage_smartbol_shipment_detail_fields", label: "Shipment Detail Fields", type: serverWidget.FieldType.SELECT });
                nFulfillShipmentDetailFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nFulfillShipmentNetSuiteFields = nFulfillShipmentDetailsSublist.addField({ id: "custpage_smartbol_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nFulfillShipmentNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var s=0; s<nListOfAllNetSuiteFields.length; s++) {
                        nFulfillShipmentNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[s].id, text: nListOfAllNetSuiteFields[s].label });
                    }
                }
                nFulfillShipmentDetailsSublist.addField({ id: "custpage_smartbol_static_value_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_fulfill_shipment_details", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nFulfillShipmentDetailsSublist, nFulfillShipmentDetailFields);

                var nFulfillAddressBlockTab = nForm.addSubtab({ id : "custpage_tab_smartbol_fulfill_address_block", label : "Address Block", tab : "custpage_tab_smartbol_fulfill" });
                var nFulfillShipperAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_shipper_address", type: serverWidget.SublistType.LIST, label: "Shipper Address", tab: "custpage_tab_smartbol_fulfill_address_block" }); 
                var nFulfillShipperAddressFields = nFulfillShipperAddressSublist.addField({ id: "custpage_smartbol_shipper_address_fields", label: "Shipper Address Fields", type: serverWidget.FieldType.SELECT });
                nFulfillShipperAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nFulfillShipperAddressNetSuiteFields = nFulfillShipperAddressSublist.addField({ id: "custpage_smartbol_address_ns_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nFulfillShipperAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var a=0; a<nListOfAllNetSuiteFields.length; a++) {
                        nFulfillShipperAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[a].id, text: nListOfAllNetSuiteFields[a].label });
                    }
                }
                nFulfillShipperAddressSublist.addField({ id: "custpage_smartbol_address_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_shipper_address_block", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nFulfillShipperAddressSublist, nFulfillShipperAddressFields);
                
                var nFulfillConsigneeAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_consignee_address", type: serverWidget.SublistType.LIST, label: "Consignee Address", tab: "custpage_tab_smartbol_fulfill_address_block" }); 
                var nFulfillConsigneeAddressFields = nFulfillConsigneeAddressSublist.addField({ id: "custpage_smartbol_consign_address_fields", label: "Consignee Address Fields", type: serverWidget.FieldType.SELECT });
                nFulfillConsigneeAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nFulfillConsigneeAddressNetSuiteFields = nFulfillConsigneeAddressSublist.addField({ id: "custpage_smartbol_consig_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nFulfillConsigneeAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var b=0; b<nListOfAllNetSuiteFields.length; b++) {
                        nFulfillConsigneeAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[b].id, text: nListOfAllNetSuiteFields[b].label });
                    }
                }
                nFulfillConsigneeAddressSublist.addField({ id: "custpage_smartbol_consigne_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_consignee_address_block", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nFulfillConsigneeAddressSublist, nFulfillConsigneeAddressFields);
                
                var nFulfillBillToAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_bill_to_address", type: serverWidget.SublistType.LIST, label: "Bill To Address", tab: "custpage_tab_smartbol_fulfill_address_block" }); 
                var nFulfillBillToAddressFields = nFulfillBillToAddressSublist.addField({ id: "custpage_smartbol_bill_to_address_fields", label: "Bill To Address Fields", type: serverWidget.FieldType.SELECT });
                nFulfillBillToAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nFulfillBillToAddressNetSuiteFields = nFulfillBillToAddressSublist.addField({ id: "custpage_smartbol_billto_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nFulfillBillToAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var c=0; c<nListOfAllNetSuiteFields.length; c++) {
                        nFulfillBillToAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[c].id, text: nListOfAllNetSuiteFields[c].label });
                    }
                }
                nFulfillBillToAddressSublist.addField({ id: "custpage_smartbol_billto_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_bill_to_address_block", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nFulfillBillToAddressSublist, nFulfillBillToAddressFields);

                var nFulfillLineItemsSublist = nForm.addSublist({ id: "custpage_list_smartbol_line_items", type: serverWidget.SublistType.LIST, label: "Line Items", tab: "custpage_tab_smartbol_fulfill" });
                var nFulfillLineItemFields = nFulfillLineItemsSublist.addField({ id: "custpage_smartbol_line_item_fields", label: "Line Item Fields", type: serverWidget.FieldType.SELECT });
                nFulfillLineItemFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nLineItemNetSuiteFields = nFulfillLineItemsSublist.addField({ id: "custpage_smartbol_line_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nLineItemNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var s=0; s<nListOfAllNetSuiteFields.length; s++) {
                        nLineItemNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[s].id, text: nListOfAllNetSuiteFields[s].label });
                    }
                }
                nFulfillLineItemsSublist.addField({ id: "custpage_smartbol_line_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_fulfill_line_items", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nFulfillLineItemsSublist, nFulfillLineItemFields);

                // Sales Order (Field Mapping) Tab

                var nSalesOrderTab = nForm.addTab({ id : "custpage_tab_smartbol_salesord", label : "Sales Order (Field Mapping)" });
                var nSalesOrdShipmentDetailsSubTab = nForm.addSubtab({ id: "custpage_subtab_smartbol_salesord_shipment_details", label: "Shipment Details", tab: "custpage_tab_smartbol_salesord" });  
                var nSalesOrdShipmentDetailsSublist = nForm.addSublist({ id: "custpage_list_smartbol_salesord_shipment_details", type: serverWidget.SublistType.LIST, label: "Shipment Details", tab: "custpage_subtab_smartbol_salesord_shipment_details" });
                var nSalesOrdShipmentDetailFields = nSalesOrdShipmentDetailsSublist.addField({ id: "custpage_smartbol_salesord_shipment_detail_fields", label: "Shipment Detail Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdShipmentDetailFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSalesOrdShipmentNetSuiteFields = nSalesOrdShipmentDetailsSublist.addField({ id: "custpage_smartbol_salesord_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdShipmentNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var s=0; s<nListOfAllNetSuiteFields.length; s++) {
                        nSalesOrdShipmentNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[s].id, text: nListOfAllNetSuiteFields[s].label });
                    }
                }
                nSalesOrdShipmentDetailsSublist.addField({ id: "custpage_smartbol_salesord_static_value_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_salesord_shipment_details", nSmartBOLIntegrationSetupDetails["smartbol_salesord_shipment_upload_fields"], nSalesOrdShipmentDetailsSublist, nSalesOrdShipmentDetailFields);

                var nAddressBlockSOTab = nForm.addSubtab({ id : "custpage_tab_smartbol_salesord_address_block", label : "Address Block", tab : "custpage_tab_smartbol_salesord" });
                var nSalesOrdShipperAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_salesord_shipper_address", type: serverWidget.SublistType.LIST, label: "Shipper Address", tab: "custpage_tab_smartbol_salesord_address_block" });
                var nSalesOrdShipperAddressFields = nSalesOrdShipperAddressSublist.addField({ id: "custpage_smartbol_salesord_shipper_address_fields", label: "Shipper Address Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdShipperAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSalesOrdShipperAddressNetSuiteFields = nSalesOrdShipperAddressSublist.addField({ id: "custpage_smartbol_salesord_address_ns_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdShipperAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var a=0; a<nListOfAllNetSuiteFields.length; a++) {
                        nSalesOrdShipperAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[a].id, text: nListOfAllNetSuiteFields[a].label });
                    }
                }
                nSalesOrdShipperAddressSublist.addField({ id: "custpage_smartbol_salesord_address_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_salesord_shipper_address_block", nSmartBOLIntegrationSetupDetails["smartbol_salesord_shipment_upload_fields"], nSalesOrdShipperAddressSublist, nSalesOrdShipperAddressFields);
                
                var nSalesOrdConsigneeAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_salesord_consignee_address", type: serverWidget.SublistType.LIST, label: "Consignee Address", tab: "custpage_tab_smartbol_salesord_address_block" });
                var nSalesOrdConsigneeAddressFields = nSalesOrdConsigneeAddressSublist.addField({ id: "custpage_smartbol_salesord_consign_address_fields", label: "Consignee Address Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdConsigneeAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSalesOrdConsigneeAddressNetSuiteFields = nSalesOrdConsigneeAddressSublist.addField({ id: "custpage_smartbol_salesord_consig_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdConsigneeAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var b=0; b<nListOfAllNetSuiteFields.length; b++) {
                        nSalesOrdConsigneeAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[b].id, text: nListOfAllNetSuiteFields[b].label });
                    }
                }
                nSalesOrdConsigneeAddressSublist.addField({ id: "custpage_smartbol_salesord_consigne_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_salesord_consignee_address_block", nSmartBOLIntegrationSetupDetails["smartbol_salesord_shipment_upload_fields"], nSalesOrdConsigneeAddressSublist, nSalesOrdConsigneeAddressFields);
                
                var nSalesOrdBillToAddressSublist = nForm.addSublist({ id: "custpage_list_smartbol_salesord_bill_to_address", type: serverWidget.SublistType.LIST, label: "Bill To Address", tab: "custpage_tab_smartbol_salesord_address_block" });
                var nSalesOrdBillToAddressFields = nSalesOrdBillToAddressSublist.addField({ id: "custpage_smartbol_salesord_bill_to_address_fields", label: "Bill To Address Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdBillToAddressFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSalesOrdBillToAddressNetSuiteFields = nSalesOrdBillToAddressSublist.addField({ id: "custpage_smartbol_salesord_billto_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdBillToAddressNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var c=0; c<nListOfAllNetSuiteFields.length; c++) {
                        nSalesOrdBillToAddressNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[c].id, text: nListOfAllNetSuiteFields[c].label });
                    }
                }
                nSalesOrdBillToAddressSublist.addField({ id: "custpage_smartbol_salesord_billto_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_salesord_bill_to_address_block", nSmartBOLIntegrationSetupDetails["smartbol_salesord_shipment_upload_fields"], nSalesOrdBillToAddressSublist, nSalesOrdBillToAddressFields);

                var nSalesOrdLineItemsSublist = nForm.addSublist({ id: "custpage_list_smartbol_salesord_line_items", type: serverWidget.SublistType.LIST, label: "Line Items", tab: "custpage_tab_smartbol_salesord" });
                var nSalesOrdLineItemFields = nSalesOrdLineItemsSublist.addField({ id: "custpage_smartbol_salesord_line_item_fields", label: "Line Item Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdLineItemFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSalesOrdLineItemNetSuiteFields = nSalesOrdLineItemsSublist.addField({ id: "custpage_smartbol_salesord_line_netsuite_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSalesOrdLineItemNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var s=0; s<nListOfAllNetSuiteFields.length; s++) {
                        nSalesOrdLineItemNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[s].id, text: nListOfAllNetSuiteFields[s].label });
                    }
                }
                nSalesOrdLineItemsSublist.addField({ id: "custpage_smartbol_salesord_line_static_fields", label: "Static Value Fields", type: serverWidget.FieldType.TEXT }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.ENTRY });
                setSubListDataValues("smartbol_salesord_line_items", nSmartBOLIntegrationSetupDetails["smartbol_salesord_shipment_upload_fields"], nSalesOrdLineItemsSublist, nSalesOrdLineItemFields);

                //PDF Download (Field Mapping) Tab

                var nPDFDownloadTab = nForm.addTab({ id : "custpage_tab_smartbol_pdf_download", label : "PDF Download (Field Mapping)" });
                var nPDFDownloadSublist = nForm.addSublist({ id: "custpage_list_smartbol_pdf_download", type: serverWidget.SublistType.LIST, label: "PDF Download", tab: "custpage_tab_smartbol_pdf_download" });
                var nSignedPDFDownloadFields = nPDFDownloadSublist.addField({ id: "custpage_smartbol_si_pdf_download_fields", label: "Signed PDF Download Fields", type: serverWidget.FieldType.SELECT });
                nSignedPDFDownloadFields.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
                var nSignedPDFDownloadNetSuiteFields = nPDFDownloadSublist.addField({ id: "custpage_smartbol_sig_pdf_down_ns_fields", label: "NetSuite Fields", type: serverWidget.FieldType.SELECT });
                nSignedPDFDownloadNetSuiteFields.addSelectOption({ value: "", text: "" });
                if(nListOfAllNetSuiteFields.length > 0) {
                    for(var d=0; d<nListOfAllNetSuiteFields.length; d++) {
                        nSignedPDFDownloadNetSuiteFields.addSelectOption({ value: nListOfAllNetSuiteFields[d].id, text: nListOfAllNetSuiteFields[d].label });
                    }
                }
                setSubListDataValues("smartbol_pdf_download", nSmartBOLIntegrationSetupDetails["smartbol_fulfill_shipment_upload_fields"], nPDFDownloadSublist, nSignedPDFDownloadFields);
                
                var nClientScriptFileId = getClientScriptFileId();
                log.debug({title : strDebugTitle, details : "nClientScriptFileId : "+nClientScriptFileId });
                if(isThereValue(nClientScriptFileId)) {
                    nForm.clientScriptFileId = nClientScriptFileId;
                }
                nForm.addSubmitButton({ label : "Save" });
                nForm.addButton({ id: "custpage_btn_close", label: "Close", functionName: "_fnSmartBOLSetupWinClose()" });
                response.writePage(nForm);
            }
            else if(request.method === 'POST')
            {
                var nStrFulfillData = { "shipment_header_fields": [], "shipper_address_block": [], "consignee_address_block": [], "bill_to_address_block": [], "shipment_line_item_fields": [], "pdf_download_fields": [] };
                var nStrSalesOrdData = { "salesord_shipment_header_fields": [], "salesord_shipper_address_block": [], "salesord_consignee_address_block": [], "salesord_bill_to_address_block": [], "salesord_shipment_line_item_fields": [] }
                var nIsActiveFulfillShipmentUpload = request.parameters.custpage_smartbol_activeshipmentupload;
                var nIsActiveFulfillShipmentUploadBtn = request.parameters.custpage_smartbol_activeshipmentupload_btn;
                var nHidePopupFulfillResponse = request.parameters.custpage_smartbol_hide_popup_response;
                var nHidePopupFulfillResponseBtn = request.parameters.custpage_smartbol_hide_popup_response_btn;
                var nIsActiveSalesOrdShipmentUpload = request.parameters.custpage_smartbol_salesord_activeshipmentupload;
                var nIsActiveSalesOrdShipmentUploadBtn = request.parameters.custpage_smartbol_salesord_activeshipmentupload_btn;
                var nHideSalesOrdPopupResponse = request.parameters.custpage_smartbol_salesord_hide_popup_response;
                var nHideSalesOrdPopupResponseBtn = request.parameters.custpage_smartbol_salesord_hide_popup_response_btn;
                var nIsActivePDFDownload = request.parameters.custpage_smartbol_active_pdf_download;
                var nAccountType = request.parameters.custpage_smartbol_account_type;
                var nIntegrationSID = request.parameters.custpage_smartbol_integration_sid;
                var nIntegrationKEY = request.parameters.custpage_smartbol_integration_key;
                log.debug({ title: strDebugTitle, details: "nIsActiveFulfillShipmentUpload : "+nIsActiveFulfillShipmentUpload+" || nIsActiveFulfillShipmentUploadBtn : "+nIsActiveFulfillShipmentUploadBtn+" || nIsActiveSalesOrdShipmentUpload : "+nIsActiveSalesOrdShipmentUpload+" || nIsActiveSalesOrdShipmentUploadBtn : "+nIsActiveSalesOrdShipmentUploadBtn+" || nHidePopupFulfillResponse : "+nHidePopupFulfillResponse+" || nHidePopuupFulfillResponseBtn: "+nHidePopupFulfillResponseBtn+" || nHideSalesOrdPopupResponse : "+nHideSalesOrdPopupResponse+" || nHideSalesOrdPopupResponseBtn : "+nHideSalesOrdPopupResponseBtn+" || nIsActivePDFDownload : "+nIsActivePDFDownload+" || nAccountType : "+nAccountType+" || nIntegrationSID : "+nIntegrationSID+" || nIntegrationKEY : "+nIntegrationKEY });

                var nFulfillShipmentDetailsLineCount = request.getLineCount({ group: "custpage_list_smartbol_shipment_details" });
                log.debug({ title: strDebugTitle, details: "nFulfillShipmentDetailsLineCount : "+nFulfillShipmentDetailsLineCount });
                if(nFulfillShipmentDetailsLineCount > 0)
                {
                    for(var x=0; x<nFulfillShipmentDetailsLineCount; x++)
                    {
                        var nStrFulfillShipmentFieldsJS = {
                            "custpage_smartbol_shipment_detail_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipment_details", name: "custpage_smartbol_shipment_detail_fields", line: x })),
                            "custpage_smartbol_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipment_details", name: "custpage_smartbol_netsuite_fields", line: x })),
                            "custpage_smartbol_static_value_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipment_details", name: "custpage_smartbol_static_value_fields", line: x }))
                        };
                        nStrFulfillData["shipment_header_fields"].push(nStrFulfillShipmentFieldsJS);
                    }
                }
                var nFulfillShipperAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_shipper_address" });
                log.debug({ title: strDebugTitle, details: "nFulfillShipperAddressLineCount : "+nFulfillShipperAddressLineCount});
                if(nFulfillShipperAddressLineCount > 0)
                {
                    for(var y=0; y<nFulfillShipperAddressLineCount; y++)
                    {
                        var nStrFulfillShipperFieldsJS = {
                            "custpage_smartbol_shipper_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipper_address", name: "custpage_smartbol_shipper_address_fields", line: y })),
                            "custpage_smartbol_address_ns_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipper_address", name: "custpage_smartbol_address_ns_fields", line: y })),
                            "custpage_smartbol_address_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_shipper_address", name: "custpage_smartbol_address_static_fields", line: y }))
                        };
                        nStrFulfillData["shipper_address_block"].push(nStrFulfillShipperFieldsJS);
                    }
                }
                var nFulfillConsigneeAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_consignee_address" });
                log.debug({ title: strDebugTitle, details: "nFulfillConsigneeAddressLineCount : "+nFulfillConsigneeAddressLineCount});
                if(nFulfillConsigneeAddressLineCount > 0)
                {
                    for(var z=0; z<nFulfillConsigneeAddressLineCount; z++)
                    {
                        var nStrFulfillConsigneeFieldsJS = {
                            "custpage_smartbol_consign_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_consignee_address", name: "custpage_smartbol_consign_address_fields", line: z })),
                            "custpage_smartbol_consig_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_consignee_address", name: "custpage_smartbol_consig_netsuite_fields", line: z })),
                            "custpage_smartbol_consigne_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_consignee_address", name: "custpage_smartbol_consigne_static_fields", line: z }))
                        };
                        nStrFulfillData["consignee_address_block"].push(nStrFulfillConsigneeFieldsJS);
                    }
                }
                var nFulfillBillToAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_bill_to_address" });
                log.debug({ title: strDebugTitle, details: "nFulfillBillToAddressLineCount : "+nFulfillBillToAddressLineCount });
                if(nFulfillBillToAddressLineCount > 0)
                {
                    for(var i=0; i<nFulfillBillToAddressLineCount; i++)
                    {
                        var nStrFulfillBillToFieldsJS = {
                            "custpage_smartbol_bill_to_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_bill_to_address", name: "custpage_smartbol_bill_to_address_fields", line: i })),
                            "custpage_smartbol_billto_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_bill_to_address", name: "custpage_smartbol_billto_netsuite_fields", line: i })),
                            "custpage_smartbol_billto_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_bill_to_address", name: "custpage_smartbol_billto_static_fields", line: i }))
                        };
                        nStrFulfillData["bill_to_address_block"].push(nStrFulfillBillToFieldsJS);
                    }
                }
                var nFulfillLineItemsCount = request.getLineCount({ group: "custpage_list_smartbol_line_items" });
                log.debug({ title: strDebugTitle, details: "nFulfillLineItemsCount : "+nFulfillLineItemsCount });
                if(nFulfillLineItemsCount > 0)
                {
                    for(var j=0; j<nFulfillLineItemsCount; j++)
                    {
                        var nStrFulfillLineFieldsJS = {
                            "custpage_smartbol_line_item_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_line_items", name: "custpage_smartbol_line_item_fields", line: j })),
                            "custpage_smartbol_line_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_line_items", name: "custpage_smartbol_line_netsuite_fields", line: j })),
                            "custpage_smartbol_line_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_line_items", name: "custpage_smartbol_line_static_fields", line: j }))
                        };
                        nStrFulfillData["shipment_line_item_fields"].push(nStrFulfillLineFieldsJS);
                    }
                }

                var nSalesOrdShipmentDetailsLineCount = request.getLineCount({ group: "custpage_list_smartbol_salesord_shipment_details" });
                log.debug({ title: strDebugTitle, details: "nSalesOrdShipmentDetailsLineCount : "+nSalesOrdShipmentDetailsLineCount });
                if(nSalesOrdShipmentDetailsLineCount > 0)
                {
                    for(var y=0; y<nSalesOrdShipmentDetailsLineCount; y++)
                    {
                        var nStrSalesOrdShipmentFieldsJS = {
                            "custpage_smartbol_salesord_shipment_detail_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipment_details", name: "custpage_smartbol_salesord_shipment_detail_fields", line: y })),
                            "custpage_smartbol_salesord_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipment_details", name: "custpage_smartbol_salesord_netsuite_fields", line: y })),
                            "custpage_smartbol_salesord_static_value_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipment_details", name: "custpage_smartbol_salesord_static_value_fields", line: y }))
                        };
                        nStrSalesOrdData["salesord_shipment_header_fields"].push(nStrSalesOrdShipmentFieldsJS);
                    }
                }
                var nSalesOrdShipperAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_salesord_shipper_address" });
                log.debug({ title: strDebugTitle, details: "nSalesOrdShipperAddressLineCount : "+nSalesOrdShipperAddressLineCount });
                if(nSalesOrdShipperAddressLineCount > 0)
                {
                    for(var y=0; y<nSalesOrdShipperAddressLineCount; y++)
                    {
                        var nStrSalesOrdShipperFieldsJS = {
                            "custpage_smartbol_salesord_shipper_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipper_address", name: "custpage_smartbol_salesord_shipper_address_fields", line: y })),
                            "custpage_smartbol_salesord_address_ns_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipper_address", name: "custpage_smartbol_salesord_address_ns_fields", line: y })),
                            "custpage_smartbol_salesord_address_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_shipper_address", name: "custpage_smartbol_salesord_address_static_fields", line: y }))
                        };
                        nStrSalesOrdData["salesord_shipper_address_block"].push(nStrSalesOrdShipperFieldsJS);
                    }
                }
                var nSalesOrdConsigneeAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_salesord_consignee_address" });
                log.debug({ title: strDebugTitle, details: "nSalesOrdConsigneeAddressLineCount : "+nSalesOrdConsigneeAddressLineCount });
                if(nSalesOrdConsigneeAddressLineCount > 0)
                {
                    for(var z=0; z<nSalesOrdConsigneeAddressLineCount; z++)
                    {
                        var nStrSalesOrdConsigneeFieldsJS = {
                            "custpage_smartbol_salesord_consign_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_consignee_address", name: "custpage_smartbol_salesord_consign_address_fields", line: z })),
                            "custpage_smartbol_salesord_consig_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_consignee_address", name: "custpage_smartbol_salesord_consig_netsuite_fields", line: z })),
                            "custpage_smartbol_salesord_consigne_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_consignee_address", name: "custpage_smartbol_salesord_consigne_static_fields", line: z }))
                        };
                        nStrSalesOrdData["salesord_consignee_address_block"].push(nStrSalesOrdConsigneeFieldsJS);
                    }
                }
                var nSalesOrdBillToAddressLineCount = request.getLineCount({ group: "custpage_list_smartbol_salesord_bill_to_address" });
                log.debug({ title: strDebugTitle, details: "nSalesOrdBillToAddressLineCount : "+nSalesOrdBillToAddressLineCount });
                if(nSalesOrdBillToAddressLineCount > 0)
                {
                    for(var i=0; i<nSalesOrdBillToAddressLineCount; i++)
                    {
                        var nStrSalesOrdBillToFieldsJS = {
                            "custpage_smartbol_salesord_bill_to_address_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_bill_to_address", name: "custpage_smartbol_salesord_bill_to_address_fields", line: i })),
                            "custpage_smartbol_salesord_billto_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_bill_to_address", name: "custpage_smartbol_salesord_billto_netsuite_fields", line: i })),
                            "custpage_smartbol_salesord_billto_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_bill_to_address", name: "custpage_smartbol_salesord_billto_static_fields", line: i }))
                        };
                        nStrSalesOrdData["salesord_bill_to_address_block"].push(nStrSalesOrdBillToFieldsJS);
                    }
                }
                var nSalesOrdLineItemsCount = request.getLineCount({ group: "custpage_list_smartbol_salesord_line_items" });
                log.debug({ title: strDebugTitle, details: "nSalesOrdLineItemsCount : "+nSalesOrdLineItemsCount });
                if(nSalesOrdLineItemsCount > 0)
                {
                    for(var j=0; j<nSalesOrdLineItemsCount; j++)
                    {
                        var nStrSalesOrdLineFieldsJS = {
                            "custpage_smartbol_salesord_line_item_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_line_items", name: "custpage_smartbol_salesord_line_item_fields", line: j })),
                            "custpage_smartbol_salesord_line_netsuite_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_line_items", name: "custpage_smartbol_salesord_line_netsuite_fields", line: j })),
                            "custpage_smartbol_salesord_line_static_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_salesord_line_items", name: "custpage_smartbol_salesord_line_static_fields", line: j }))
                        };
                        nStrSalesOrdData["salesord_shipment_line_item_fields"].push(nStrSalesOrdLineFieldsJS);
                    }
                }

                var nPDFDownloadCount = request.getLineCount({ group: "custpage_list_smartbol_pdf_download" });
                log.debug({ title: strDebugTitle, details: "nPDFDownloadCount : "+nPDFDownloadCount });
                if(nPDFDownloadCount > 0)
                {
                    for(var k=0; k<nPDFDownloadCount; k++)
                    {
                        var nStrPDFDownFieldsJS = {
                            "custpage_smartbol_si_pdf_download_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_pdf_download", name: "custpage_smartbol_si_pdf_download_fields", line: k })),
                            "custpage_smartbol_sig_pdf_down_ns_fields": isEmpty(request.getSublistValue({ group: "custpage_list_smartbol_pdf_download", name: "custpage_smartbol_sig_pdf_down_ns_fields", line: k }))
                        };
                        nStrFulfillData["pdf_download_fields"].push(nStrPDFDownFieldsJS);
                    }
                }

                if( (nStrFulfillData["shipment_header_fields"].length > 0) || (nStrSalesOrdData["salesord_shipment_header_fields"].length > 0))
                {
                    var nExistingEntriesData = checkExistingRecords();
                    log.debug({ title: strDebugTitle, details: "nExistingEntriesData ("+Object.keys(nExistingEntriesData).length+"): "+JSON.stringify(nExistingEntriesData) });
                    if(nExistingEntriesData.resFlg == false)
                    {
                        var objRecord = record.create({ type: "customrecord_smartbol_integration_setup", isDynamic: true });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_activeshipmentupload", value: (nIsActiveFulfillShipmentUpload == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_if_activeshipup_btn", value: (nIsActiveFulfillShipmentUploadBtn == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_so_activeshipupload", value: (nIsActiveSalesOrdShipmentUpload == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_so_activeshipup_btn", value: (nIsActiveSalesOrdShipmentUploadBtn == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_hide_popup_response", value: (nHidePopupFulfillResponse == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_if_hide_response_btn", value: (nHidePopupFulfillResponseBtn == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_so_hide_pop_response", value: (nHideSalesOrdPopupResponse == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_so_hide_response_btn", value: (nHideSalesOrdPopupResponseBtn == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_active_pdf_download", value: (nIsActivePDFDownload == "T") ? true : false });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_account_type", value: nAccountType });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_integration_sid", value: nIntegrationSID });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_integration_key", value: nIntegrationKEY });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_shipment_up_fields", value: JSON.stringify(nStrFulfillData) });
                        objRecord.setValue({ fieldId: "custrecord_smartbol_so_shipment_up_flds", value: JSON.stringify(nStrSalesOrdData) });
                        var nCreatedRecordId = objRecord.save({ enableSourcing: true, ignoreMandatoryFields: true });
                        log.debug({title : strDebugTitle, details : 'nCreatedRecordId : '+nCreatedRecordId });
                    }
                    else if(nExistingEntriesData.resFlg == true)
                    {
                        var nSubmitedRecordId = record.submitFields({
                            type: "customrecord_smartbol_integration_setup",
                            id: nExistingEntriesData.recId,
                            values: {
                                custrecord_smartbol_activeshipmentupload: (nIsActiveFulfillShipmentUpload == "T") ? true : false,
                                custrecord_smartbol_if_activeshipup_btn: (nIsActiveFulfillShipmentUploadBtn == "T") ? true : false,
                                custrecord_smartbol_so_activeshipupload: (nIsActiveSalesOrdShipmentUpload == "T") ? true : false,
                                custrecord_smartbol_so_activeshipup_btn: (nIsActiveSalesOrdShipmentUploadBtn == "T") ? true : false,
                                custrecord_smartbol_hide_popup_response: (nHidePopupFulfillResponse == "T") ? true : false,
                                custrecord_smartbol_if_hide_response_btn: (nHidePopupFulfillResponseBtn == "T") ? true : false,
                                custrecord_smartbol_so_hide_pop_response: (nHideSalesOrdPopupResponse == "T") ? true : false,
                                custrecord_smartbol_so_hide_response_btn: (nHideSalesOrdPopupResponseBtn == "T") ? true : false,
                                custrecord_smartbol_active_pdf_download: (nIsActivePDFDownload == "T") ? true : false,
                                custrecord_smartbol_account_type: nAccountType,
                                custrecord_smartbol_integration_sid: nIntegrationSID,
                                custrecord_smartbol_integration_key: nIntegrationKEY,
                                custrecord_smartbol_shipment_up_fields: JSON.stringify(nStrFulfillData),
                                custrecord_smartbol_so_shipment_up_flds: JSON.stringify(nStrSalesOrdData)
                            }
                        });
                        log.debug({title : strDebugTitle, details : 'nSubmitedRecordId : '+nSubmitedRecordId });
                    }
                }
                response.sendRedirect({ type: https.RedirectType.SUITELET, identifier: "customscript_smartbol_setup_su", id: "customdeploy_smartbol_setup_su", parameters: "" });
            }
            var nRemainingUsage = runtime.getCurrentScript().getRemainingUsage();
            log.debug({title : strDebugTitle, details : 'Remaining Usage : '+nRemainingUsage });
            log.debug({title: strDebugTitle, details: '================ END ================' });
        }
        catch(err) {
            log.error({ title: strDebugTitle+" Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        } 
    }
    function getClientScriptFileId()
    {
        var rtnData = "";
        try
        {
            var nFileSearchObj = search.create({
                type: "file",
                filters:
                [
                    ["name", "is", "smartbol_setup_cs.js"], 
                    "AND", 
                    ["filetype", "anyof", "JAVASCRIPT"]
                ],
                columns: ["internalid"]
            }).run().getRange({start:0,end:1000});
            if((nFileSearchObj.length > 0) && (nFileSearchObj.length == 1)) {
                rtnData = nFileSearchObj[0].getValue({ name: "internalid" });
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" getClientScriptFileId Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        return rtnData;
    }
    function setSubListDataValues(nIsFields, nIntegrationSetupDetails, objSublists, nSmartBOLFields)
    {
        try
        {
            if(Object.keys(nIntegrationSetupDetails).length > 0)
            {
                if(nIsFields == "smartbol_fulfill_shipment_details")
                {
                    if(nIntegrationSetupDetails["shipment_header_fields"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Shipment Header Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["shipment_header_fields"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["shipment_header_fields"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["shipment_header_fields"]).length != nIntegrationSetupDetails["shipment_header_fields"].length) && (Object.keys(nSmartBOLShipmentUploadFields["shipment_header_fields"]).length > nIntegrationSetupDetails["shipment_header_fields"].length))
                        {
                            var nShipmentHeaderIndex = 0;
                            for(var nShipmentHeaderFieldID in nSmartBOLShipmentUploadFields["shipment_header_fields"])
                            {
                                for(var p=0; p<nIntegrationSetupDetails["shipment_header_fields"].length; p++)
                                {
                                    if(nShipmentHeaderFieldID == nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields].label+" ("+nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_shipment_detail_fields', line: nShipmentHeaderIndex, value: nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_shipment_detail_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_netsuite_fields', line: nShipmentHeaderIndex, value: isNull(nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_static_value_fields', line: nShipmentHeaderIndex, value: isNull(nIntegrationSetupDetails["shipment_header_fields"][p].custpage_smartbol_static_value_fields) });
                                        break;
                                    }
                                    if(p==((nIntegrationSetupDetails["shipment_header_fields"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nShipmentHeaderFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nShipmentHeaderFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nShipmentHeaderFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_header_fields"][nShipmentHeaderFieldID].label+" ("+nShipmentHeaderFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_shipment_detail_fields', line: nShipmentHeaderIndex, value: nShipmentHeaderFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_netsuite_fields', line: nShipmentHeaderIndex, value: isNull(nSmartBOLShipmentUploadFields["shipment_header_fields"][nShipmentHeaderFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_static_value_fields', line: nShipmentHeaderIndex, value: null });
                                    }
                                }
                                nShipmentHeaderIndex++
                            }
                        }
                        else
                        {
                            for(var i=0; i<nIntegrationSetupDetails["shipment_header_fields"].length; i++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_header_fields"][nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields].label+" ("+nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_shipment_detail_fields', line: i, value: nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_shipment_detail_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_netsuite_fields', line: i, value: isNull(nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_static_value_fields', line: i, value: isNull(nIntegrationSetupDetails["shipment_header_fields"][i].custpage_smartbol_static_value_fields) });
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_shipper_address_block")
                {
                    if(nIntegrationSetupDetails["shipper_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Shipper Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["shipper_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["shipper_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["shipper_address_block"]).length != nIntegrationSetupDetails["shipper_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["shipper_address_block"]).length > nIntegrationSetupDetails["shipper_address_block"].length))
                        {
                            var nShipperAddressIndex = 0;
                            for(var nShipperAddressFieldID in nSmartBOLShipmentUploadFields["shipper_address_block"])
                            {
                                for(var n=0; n<nIntegrationSetupDetails["shipper_address_block"].length; n++)
                                {
                                    if(nShipperAddressFieldID == nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields].label+" ("+nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_shipper_address_fields', line: nShipperAddressIndex, value: nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_shipper_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_address_ns_fields', line: nShipperAddressIndex, value: isNull(nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_address_ns_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_address_static_fields', line: nShipperAddressIndex, value: isNull(nIntegrationSetupDetails["shipper_address_block"][n].custpage_smartbol_address_static_fields) });
                                        break;
                                    }
                                    if(n==((nIntegrationSetupDetails["shipper_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nShipperAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nShipperAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nShipperAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipper_address_block"][nShipperAddressFieldID].label+" ("+nShipperAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_shipper_address_fields', line: nShipperAddressIndex, value: nShipperAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_address_ns_fields', line: nShipperAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["shipper_address_block"][nShipperAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_address_static_fields', line: nShipperAddressIndex, value: null });
                                    }
                                }
                                nShipperAddressIndex++
                            }
                        }
                        else
                        {
                            for(var j=0; j<nIntegrationSetupDetails["shipper_address_block"].length; j++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipper_address_block"][nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields].label+" ("+nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_shipper_address_fields', line: j, value: nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_shipper_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_address_ns_fields', line: j, value: isNull(nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_address_ns_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_address_static_fields', line: j, value: isNull(nIntegrationSetupDetails["shipper_address_block"][j].custpage_smartbol_address_static_fields) });
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_consignee_address_block")
                {
                    if(nIntegrationSetupDetails["consignee_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Consignee Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["consignee_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["consignee_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["consignee_address_block"]).length != nIntegrationSetupDetails["consignee_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["consignee_address_block"]).length > nIntegrationSetupDetails["consignee_address_block"].length))
                        {
                            var nConsigneeAddressIndex = 0;
                            for(var nConsigneeAddressFieldID in nSmartBOLShipmentUploadFields["consignee_address_block"])
                            {
                                for(var m=0; m<nIntegrationSetupDetails["consignee_address_block"].length; m++)
                                {
                                    if(nConsigneeAddressFieldID == nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields].label+" ("+nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consign_address_fields', line: nConsigneeAddressIndex, value: nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consign_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consig_netsuite_fields', line: nConsigneeAddressIndex, value: isNull(nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consig_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consigne_static_fields', line: nConsigneeAddressIndex, value: isNull(nIntegrationSetupDetails["consignee_address_block"][m].custpage_smartbol_consigne_static_fields) });
                                        break;
                                    }
                                    if(m==((nIntegrationSetupDetails["consignee_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nConsigneeAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nConsigneeAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nConsigneeAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["consignee_address_block"][nConsigneeAddressFieldID].label+" ("+nConsigneeAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consign_address_fields', line: nConsigneeAddressIndex, value: nConsigneeAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consig_netsuite_fields', line: nConsigneeAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["consignee_address_block"][nConsigneeAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_consigne_static_fields', line: nConsigneeAddressIndex, value: null });
                                    }
                                }
                                nConsigneeAddressIndex++
                            }
                        }
                        else
                        {
                            for(var x=0; x<nIntegrationSetupDetails["consignee_address_block"].length; x++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["consignee_address_block"][nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields].label+" ("+nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consign_address_fields', line: x, value: nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consign_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consig_netsuite_fields', line: x, value: isNull(nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consig_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consigne_static_fields', line: x, value: isNull(nIntegrationSetupDetails["consignee_address_block"][x].custpage_smartbol_consigne_static_fields) });
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_bill_to_address_block")
                {
                    if(nIntegrationSetupDetails["bill_to_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Bill To Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["bill_to_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["bill_to_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["bill_to_address_block"]).length != nIntegrationSetupDetails["bill_to_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["bill_to_address_block"]).length > nIntegrationSetupDetails["bill_to_address_block"].length))
                        {
                            var nBillToAddressIndex = 0;
                            for(var nBillToAddressFieldID in nSmartBOLShipmentUploadFields["bill_to_address_block"])
                            {
                                for(var l=0; l<nIntegrationSetupDetails["bill_to_address_block"].length; l++)
                                {
                                    if(nBillToAddressFieldID == nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields].label+" ("+nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_bill_to_address_fields', line: nBillToAddressIndex, value: nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_bill_to_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_billto_netsuite_fields', line: nBillToAddressIndex, value: isNull(nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_billto_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_billto_static_fields', line: nBillToAddressIndex, value: isNull(nIntegrationSetupDetails["bill_to_address_block"][l].custpage_smartbol_billto_static_fields) });
                                        break;
                                    }
                                    if(l==((nIntegrationSetupDetails["bill_to_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nBillToAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nBillToAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nBillToAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["bill_to_address_block"][nBillToAddressFieldID].label+" ("+nBillToAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_bill_to_address_fields', line: nBillToAddressIndex, value: nBillToAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_billto_netsuite_fields', line: nBillToAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["bill_to_address_block"][nBillToAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_billto_static_fields', line: nBillToAddressIndex, value: null });
                                    }
                                }
                                nBillToAddressIndex++
                            }
                        }
                        else
                        {
                            for(var y=0; y<nIntegrationSetupDetails["bill_to_address_block"].length; y++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["bill_to_address_block"][nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields].label+" ("+nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_bill_to_address_fields', line: y, value: nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_bill_to_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_billto_netsuite_fields', line: y, value: isNull(nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_billto_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_billto_static_fields', line: y, value: isNull(nIntegrationSetupDetails["bill_to_address_block"][y].custpage_smartbol_billto_static_fields) });
                            }
                        } 
                    }
                }
                if(nIsFields == "smartbol_fulfill_line_items")
                {
                    if(nIntegrationSetupDetails["shipment_line_item_fields"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Line Items Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["shipment_line_item_fields"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["shipment_line_item_fields"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["shipment_line_item_fields"]).length != nIntegrationSetupDetails["shipment_line_item_fields"].length) && (Object.keys(nSmartBOLShipmentUploadFields["shipment_line_item_fields"]).length > nIntegrationSetupDetails["shipment_line_item_fields"].length))
                        {
                            var nLineItemIndex = 0;
                            for(var nLineItemsFieldID in nSmartBOLShipmentUploadFields["shipment_line_item_fields"])
                            {
                                for(var k=0; k<nIntegrationSetupDetails["shipment_line_item_fields"].length; k++)
                                {
                                    if(nLineItemsFieldID == nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields].label+" ("+nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_item_fields', line: nLineItemIndex, value: nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_item_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_netsuite_fields', line: nLineItemIndex, value: isNull(nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_static_fields', line: nLineItemIndex, value: isNull(nIntegrationSetupDetails["shipment_line_item_fields"][k].custpage_smartbol_line_static_fields) });
                                        break;
                                    }
                                    if(k==((nIntegrationSetupDetails["shipment_line_item_fields"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nLineItemsFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nLineItemsFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nLineItemsFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nLineItemsFieldID].label+" ("+nLineItemsFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_item_fields', line: nLineItemIndex, value: nLineItemsFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_netsuite_fields', line: nLineItemIndex, value: isNull(nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nLineItemsFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_line_static_fields', line: nLineItemIndex, value: null });
                                    }
                                }
                                nLineItemIndex++
                            }
                        }
                        else
                        {
                            for(var z=0; z<nIntegrationSetupDetails["shipment_line_item_fields"].length; z++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields].label+" ("+nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_item_fields', line: z, value: nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_item_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_netsuite_fields', line: z, value: isNull(nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_static_fields', line: z, value: isNull(nIntegrationSetupDetails["shipment_line_item_fields"][z].custpage_smartbol_line_static_fields) });
                            }
                        } 
                    }
                }
                if(nIsFields == "smartbol_salesord_shipment_details")
                    {
                        if(nIntegrationSetupDetails["salesord_shipment_header_fields"].length > 0)
                        {
                            log.debug({title : strDebugTitle, details : 'Sales Order Shipment Header Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["salesord_shipment_header_fields"].length+') ' });
                            if((Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"]).length != nIntegrationSetupDetails["salesord_shipment_header_fields"].length) && (Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"]).length > nIntegrationSetupDetails["salesord_shipment_header_fields"].length))
                            {
                                var nShipmentHeaderIndex = 0;
                                for(var nShipmentHeaderFieldID in nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"])
                                {
                                    for(var p=0; p<nIntegrationSetupDetails["salesord_shipment_header_fields"].length; p++)
                                    {
                                        if(nShipmentHeaderFieldID == nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields)
                                        {
                                            nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields].label+" ("+nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields+")"+'</p>' });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipment_detail_fields', line: nShipmentHeaderIndex, value: nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_shipment_detail_fields });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_netsuite_fields', line: nShipmentHeaderIndex, value: isNull(nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_netsuite_fields) });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_static_value_fields', line: nShipmentHeaderIndex, value: isNull(nIntegrationSetupDetails["salesord_shipment_header_fields"][p].custpage_smartbol_salesord_static_value_fields) });
                                            break;
                                        }
                                        if(p==((nIntegrationSetupDetails["salesord_shipment_header_fields"].length)-1))
                                        {
                                            nSmartBOLFields.addSelectOption({ value: nShipmentHeaderFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nShipmentHeaderFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nShipmentHeaderFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nShipmentHeaderFieldID].label+" ("+nShipmentHeaderFieldID+")"+'</p>' });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipment_detail_fields', line: nShipmentHeaderIndex, value: nShipmentHeaderFieldID });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_netsuite_fields', line: nShipmentHeaderIndex, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nShipmentHeaderFieldID].ns_value) });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_static_value_fields', line: nShipmentHeaderIndex, value: null });
                                        }
                                    }
                                    nShipmentHeaderIndex++
                                }
                            }
                            else
                            {
                                for(var i=0; i<nIntegrationSetupDetails["salesord_shipment_header_fields"].length; i++)
                                {
                                    nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields].label+" ("+nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields+")"+'</p>' });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipment_detail_fields', line: i, value: nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_shipment_detail_fields });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_netsuite_fields', line: i, value: isNull(nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_netsuite_fields) });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_static_value_fields', line: i, value: isNull(nIntegrationSetupDetails["salesord_shipment_header_fields"][i].custpage_smartbol_salesord_static_value_fields) });
                                }
                            }
                        }
                }
                if(nIsFields == "smartbol_salesord_shipper_address_block")
                {
                    if(nIntegrationSetupDetails["salesord_shipper_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Sales Order Shipper Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["salesord_shipper_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"]).length != nIntegrationSetupDetails["salesord_shipper_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"]).length > nIntegrationSetupDetails["salesord_shipper_address_block"].length))
                        {
                            var nShipperAddressIndex = 0;
                            for(var nShipperAddressFieldID in nSmartBOLShipmentUploadFields["salesord_shipper_address_block"])
                            {
                                for(var n=0; n<nIntegrationSetupDetails["salesord_shipper_address_block"].length; n++)
                                {
                                    if(nShipperAddressFieldID == nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields].label+" ("+nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipper_address_fields', line: nShipperAddressIndex, value: nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_shipper_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_ns_fields', line: nShipperAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_address_ns_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_static_fields', line: nShipperAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_shipper_address_block"][n].custpage_smartbol_salesord_address_static_fields) });
                                        break;
                                    }
                                    if(n==((nIntegrationSetupDetails["salesord_shipper_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nShipperAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nShipperAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nShipperAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nShipperAddressFieldID].label+" ("+nShipperAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipper_address_fields', line: nShipperAddressIndex, value: nShipperAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_ns_fields', line: nShipperAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nShipperAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_static_fields', line: nShipperAddressIndex, value: null });
                                    }
                                }
                                nShipperAddressIndex++
                            }
                        }
                        else
                        {
                            for(var j=0; j<nIntegrationSetupDetails["salesord_shipper_address_block"].length; j++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields].label+" ("+nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipper_address_fields', line: j, value: nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_shipper_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_ns_fields', line: j, value: isNull(nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_address_ns_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_static_fields', line: j, value: isNull(nIntegrationSetupDetails["salesord_shipper_address_block"][j].custpage_smartbol_salesord_address_static_fields) });
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_consignee_address_block")
                {
                    if(nIntegrationSetupDetails["salesord_consignee_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Sales Order Consignee Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["salesord_consignee_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"]).length != nIntegrationSetupDetails["salesord_consignee_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"]).length > nIntegrationSetupDetails["salesord_consignee_address_block"].length))
                        {
                            var nConsigneeAddressIndex = 0;
                            for(var nConsigneeAddressFieldID in nSmartBOLShipmentUploadFields["salesord_consignee_address_block"])
                            {
                                for(var m=0; m<nIntegrationSetupDetails["salesord_consignee_address_block"].length; m++)
                                {
                                    if(nConsigneeAddressFieldID == nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields].label+" ("+nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consign_address_fields', line: nConsigneeAddressIndex, value: nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consign_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consig_netsuite_fields', line: nConsigneeAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consig_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consigne_static_fields', line: nConsigneeAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_consignee_address_block"][m].custpage_smartbol_salesord_consigne_static_fields) });
                                        break;
                                    }
                                    if(m==((nIntegrationSetupDetails["salesord_consignee_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nConsigneeAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nConsigneeAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nConsigneeAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nConsigneeAddressFieldID].label+" ("+nConsigneeAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consign_address_fields', line: nConsigneeAddressIndex, value: nConsigneeAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consig_netsuite_fields', line: nConsigneeAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nConsigneeAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consigne_static_fields', line: nConsigneeAddressIndex, value: null });
                                    }
                                }
                                nConsigneeAddressIndex++
                            }
                        }
                        else
                        {
                            for(var x=0; x<nIntegrationSetupDetails["salesord_consignee_address_block"].length; x++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields].label+" ("+nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consign_address_fields', line: x, value: nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consign_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consig_netsuite_fields', line: x, value: isNull(nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consig_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consigne_static_fields', line: x, value: isNull(nIntegrationSetupDetails["salesord_consignee_address_block"][x].custpage_smartbol_salesord_consigne_static_fields) });
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_bill_to_address_block")
                {
                    if(nIntegrationSetupDetails["salesord_bill_to_address_block"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Sales Order Bill To Address Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["salesord_bill_to_address_block"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"]).length != nIntegrationSetupDetails["salesord_bill_to_address_block"].length) && (Object.keys(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"]).length > nIntegrationSetupDetails["salesord_bill_to_address_block"].length))
                        {
                            var nBillToAddressIndex = 0;
                            for(var nBillToAddressFieldID in nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"])
                            {
                                for(var l=0; l<nIntegrationSetupDetails["salesord_bill_to_address_block"].length; l++)
                                {
                                    if(nBillToAddressFieldID == nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields].label+" ("+nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_bill_to_address_fields', line: nBillToAddressIndex, value: nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_bill_to_address_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_netsuite_fields', line: nBillToAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_billto_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_static_fields', line: nBillToAddressIndex, value: isNull(nIntegrationSetupDetails["salesord_bill_to_address_block"][l].custpage_smartbol_salesord_billto_static_fields) });
                                        break;
                                    }
                                    if(l==((nIntegrationSetupDetails["salesord_bill_to_address_block"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nBillToAddressFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nBillToAddressFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nBillToAddressFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nBillToAddressFieldID].label+" ("+nBillToAddressFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_bill_to_address_fields', line: nBillToAddressIndex, value: nBillToAddressFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_netsuite_fields', line: nBillToAddressIndex, value: isNull(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nBillToAddressFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_static_fields', line: nBillToAddressIndex, value: null });
                                    }
                                }
                                nBillToAddressIndex++
                            }
                        }
                        else
                        {
                            for(var y=0; y<nIntegrationSetupDetails["salesord_bill_to_address_block"].length; y++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields].label+" ("+nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_bill_to_address_fields', line: y, value: nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_bill_to_address_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_netsuite_fields', line: y, value: isNull(nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_billto_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_static_fields', line: y, value: isNull(nIntegrationSetupDetails["salesord_bill_to_address_block"][y].custpage_smartbol_salesord_billto_static_fields) });
                            }
                        } 
                    }
                }
                if(nIsFields == "smartbol_salesord_line_items")
                {
                    if(nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length > 0)
                    {
                        log.debug({title : strDebugTitle, details : 'Sales Order Line Items Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length+') ' });
                        if((Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"]).length != nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length) && (Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"]).length > nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length))
                        {
                            var nLineItemIndex = 0;
                            for(var nLineItemsFieldID in nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"])
                            {
                                for(var k=0; k<nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length; k++)
                                {
                                    if(nLineItemsFieldID == nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields)
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields].label+" ("+nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_item_fields', line: nLineItemIndex, value: nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_item_fields });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_netsuite_fields', line: nLineItemIndex, value: isNull(nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_netsuite_fields) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_static_fields', line: nLineItemIndex, value: isNull(nIntegrationSetupDetails["salesord_shipment_line_item_fields"][k].custpage_smartbol_salesord_line_static_fields) });
                                        break;
                                    }
                                    if(k==((nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length)-1))
                                    {
                                        nSmartBOLFields.addSelectOption({ value: nLineItemsFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nLineItemsFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nLineItemsFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nLineItemsFieldID].label+" ("+nLineItemsFieldID+")"+'</p>' });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_item_fields', line: nLineItemIndex, value: nLineItemsFieldID });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_netsuite_fields', line: nLineItemIndex, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nLineItemsFieldID].ns_value) });
                                        objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_static_fields', line: nLineItemIndex, value: null });
                                    }
                                }
                                nLineItemIndex++
                            }
                        }
                        else
                        {
                            for(var z=0; z<nIntegrationSetupDetails["salesord_shipment_line_item_fields"].length; z++)
                            {
                                nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields].label+" ("+nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_item_fields', line: z, value: nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_item_fields });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_netsuite_fields', line: z, value: isNull(nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_netsuite_fields) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_static_fields', line: z, value: isNull(nIntegrationSetupDetails["salesord_shipment_line_item_fields"][z].custpage_smartbol_salesord_line_static_fields) });
                            }
                        } 
                    }
                }
                if(nIsFields == "smartbol_pdf_download")
                {
                    if(isThereValue(nIntegrationSetupDetails["pdf_download_fields"]))
                    {
                        if(nIntegrationSetupDetails["pdf_download_fields"].length > 0)
                        {
                            log.debug({title : strDebugTitle, details : 'PDF Download Fields : ("Object Length"'+Object.keys(nSmartBOLShipmentUploadFields["pdf_download_fields"]).length+' == "Sublist Length"'+nIntegrationSetupDetails["pdf_download_fields"].length+') ' });
                            if((Object.keys(nSmartBOLShipmentUploadFields["pdf_download_fields"]).length != nIntegrationSetupDetails["pdf_download_fields"].length) && (Object.keys(nSmartBOLShipmentUploadFields["pdf_download_fields"]).length > nIntegrationSetupDetails["pdf_download_fields"].length))
                            {
                                var nPDFDownloadIndex = 0;
                                for(var nPDFDownloadFieldID in nSmartBOLShipmentUploadFields["pdf_download_fields"])
                                {
                                    for(var h=0; h<nIntegrationSetupDetails["pdf_download_fields"].length; h++)
                                    {
                                        if(nPDFDownloadFieldID == nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields)
                                        {
                                            nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields].max_size+'">'+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields].label+" ("+nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields+")"+'</p>' });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_si_pdf_download_fields', line: nPDFDownloadIndex, value: nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_si_pdf_download_fields });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_sig_pdf_down_ns_fields', line: nPDFDownloadIndex, value: isNull(nIntegrationSetupDetails["pdf_download_fields"][h].custpage_smartbol_sig_pdf_down_ns_fields) });
                                            break;
                                        }
                                        if(h==((nIntegrationSetupDetails["pdf_download_fields"].length)-1))
                                        {
                                            nSmartBOLFields.addSelectOption({ value: nPDFDownloadFieldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nPDFDownloadFieldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nPDFDownloadFieldID].max_size+'">'+nSmartBOLShipmentUploadFields["pdf_download_fields"][nPDFDownloadFieldID].label+" ("+nPDFDownloadFieldID+")"+'</p>' });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_si_pdf_download_fields', line: nPDFDownloadIndex, value: nPDFDownloadFieldID });
                                            objSublists.setSublistValue({ id: 'custpage_smartbol_sig_pdf_down_ns_fields', line: nPDFDownloadIndex, value: null });
                                        }
                                    }
                                    nPDFDownloadIndex++
                                }
                            }
                            else
                            {
                                for(var d=0; d<nIntegrationSetupDetails["pdf_download_fields"].length; d++)
                                {
                                    nSmartBOLFields.addSelectOption({ value: nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields].req+', Max Size: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields].max_size+'">'+nSmartBOLShipmentUploadFields["pdf_download_fields"][nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields].label+" ("+nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields+")"+'</p>' });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_si_pdf_download_fields', line: d, value: nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_si_pdf_download_fields });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_sig_pdf_down_ns_fields', line: d, value: isNull(nIntegrationSetupDetails["pdf_download_fields"][d].custpage_smartbol_sig_pdf_down_ns_fields) });
                                }
                            }   
                        }
                    }
                    else
                    {
                        if(Object.keys(nSmartBOLShipmentUploadFields["pdf_download_fields"]).length > 0)
                        {
                            var nPDFDownIdx = 0;
                            for(var lineItemFldID in nSmartBOLShipmentUploadFields["pdf_download_fields"])
                            {
                                if(nSmartBOLShipmentUploadFields["pdf_download_fields"].hasOwnProperty(lineItemFldID))
                                {
                                    nSmartBOLFields.addSelectOption({ value: lineItemFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].max_size+'">'+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].label+" ("+lineItemFldID+")"+'</p>' });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_si_pdf_download_fields', line: nPDFDownIdx, value: lineItemFldID });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_sig_pdf_down_ns_fields', line: nPDFDownIdx, value: null });
                                    nPDFDownIdx++;
                                }
                            }
                        }
                    }
                }
            }
            else
            {
                if(nIsFields == "smartbol_fulfill_shipment_details")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["shipment_header_fields"]).length > 0)
                    {
                        var nShipmentIdx = 0;
                        for(var shipmentFldID in nSmartBOLShipmentUploadFields["shipment_header_fields"])
                        {
                            if(nSmartBOLShipmentUploadFields["shipment_header_fields"].hasOwnProperty(shipmentFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: shipmentFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][shipmentFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_header_fields"][shipmentFldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_header_fields"][shipmentFldID].label+" ("+shipmentFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_shipment_detail_fields', line: nShipmentIdx, value: shipmentFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_netsuite_fields', line: nShipmentIdx, value: isNull(nSmartBOLShipmentUploadFields["shipment_header_fields"][shipmentFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_static_value_fields', line: nShipmentIdx, value: null });
                                nShipmentIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_shipper_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["shipper_address_block"]).length > 0)
                    {
                        var nShipperIdx = 0;
                        for(var shipperFldID in nSmartBOLShipmentUploadFields["shipper_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["shipper_address_block"].hasOwnProperty(shipperFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: shipperFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipper_address_block"][shipperFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipper_address_block"][shipperFldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipper_address_block"][shipperFldID].label+" ("+shipperFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_shipper_address_fields', line: nShipperIdx, value: shipperFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_address_ns_fields', line: nShipperIdx, value: isNull(nSmartBOLShipmentUploadFields["shipper_address_block"][shipperFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_address_static_fields', line: nShipperIdx, value: null });
                                nShipperIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_consignee_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["consignee_address_block"]).length > 0)
                    {
                        var nConsigneeIdx = 0;
                        for(var consigneeFldID in nSmartBOLShipmentUploadFields["consignee_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["consignee_address_block"].hasOwnProperty(consigneeFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: consigneeFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["consignee_address_block"][consigneeFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["consignee_address_block"][consigneeFldID].max_size+'">'+nSmartBOLShipmentUploadFields["consignee_address_block"][consigneeFldID].label+" ("+consigneeFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consign_address_fields', line: nConsigneeIdx, value: consigneeFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consig_netsuite_fields', line: nConsigneeIdx, value: isNull(nSmartBOLShipmentUploadFields["consignee_address_block"][consigneeFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_consigne_static_fields', line: nConsigneeIdx, value: null });
                                nConsigneeIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_bill_to_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["bill_to_address_block"]).length > 0)
                    {
                        var nBillToIdx = 0;
                        for(var billToFldID in nSmartBOLShipmentUploadFields["bill_to_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["bill_to_address_block"].hasOwnProperty(billToFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: billToFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][billToFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["bill_to_address_block"][billToFldID].max_size+'">'+nSmartBOLShipmentUploadFields["bill_to_address_block"][billToFldID].label+" ("+billToFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_bill_to_address_fields', line: nBillToIdx, value: billToFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_billto_netsuite_fields', line: nBillToIdx, value: isNull(nSmartBOLShipmentUploadFields["bill_to_address_block"][billToFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_billto_static_fields', line: nBillToIdx, value: null });
                                nBillToIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_fulfill_line_items")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["shipment_line_item_fields"]).length > 0)
                    {
                        var nLineItemIdx = 0;
                        for(var lineItemFldID in nSmartBOLShipmentUploadFields["shipment_line_item_fields"])
                        {
                            if(nSmartBOLShipmentUploadFields["shipment_line_item_fields"].hasOwnProperty(lineItemFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: lineItemFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][lineItemFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][lineItemFldID].max_size+'">'+nSmartBOLShipmentUploadFields["shipment_line_item_fields"][lineItemFldID].label+" ("+lineItemFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_item_fields', line: nLineItemIdx, value: lineItemFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_netsuite_fields', line: nLineItemIdx, value: isNull(nSmartBOLShipmentUploadFields["shipment_line_item_fields"][lineItemFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_line_static_fields', line: nLineItemIdx, value: null });
                                nLineItemIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_shipment_details")
                    {
                        if(Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"]).length > 0)
                        {
                            var nShipmentIdx = 0;
                            for(var shipmentFldID in nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"])
                            {
                                if(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"].hasOwnProperty(shipmentFldID))
                                {
                                    nSmartBOLFields.addSelectOption({ value: shipmentFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][shipmentFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][shipmentFldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][shipmentFldID].label+" ("+shipmentFldID+")"+'</p>' });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipment_detail_fields', line: nShipmentIdx, value: shipmentFldID });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_netsuite_fields', line: nShipmentIdx, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipment_header_fields"][shipmentFldID].ns_value) });
                                    objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_static_value_fields', line: nShipmentIdx, value: null });
                                    nShipmentIdx++;
                                }
                            }
                        }
                }
                if(nIsFields == "smartbol_salesord_shipper_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"]).length > 0)
                    {
                        var nShipperIdx = 0;
                        for(var shipperFldID in nSmartBOLShipmentUploadFields["salesord_shipper_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"].hasOwnProperty(shipperFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: shipperFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][shipperFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][shipperFldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][shipperFldID].label+" ("+shipperFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_shipper_address_fields', line: nShipperIdx, value: shipperFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_ns_fields', line: nShipperIdx, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipper_address_block"][shipperFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_address_static_fields', line: nShipperIdx, value: null });
                                nShipperIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_consignee_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"]).length > 0)
                    {
                        var nConsigneeIdx = 0;
                        for(var consigneeFldID in nSmartBOLShipmentUploadFields["salesord_consignee_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"].hasOwnProperty(consigneeFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: consigneeFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][consigneeFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][consigneeFldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][consigneeFldID].label+" ("+consigneeFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consign_address_fields', line: nConsigneeIdx, value: consigneeFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consig_netsuite_fields', line: nConsigneeIdx, value: isNull(nSmartBOLShipmentUploadFields["salesord_consignee_address_block"][consigneeFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_consigne_static_fields', line: nConsigneeIdx, value: null });
                                nConsigneeIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_bill_to_address_block")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"]).length > 0)
                    {
                        var nBillToIdx = 0;
                        for(var billToFldID in nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"])
                        {
                            if(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"].hasOwnProperty(billToFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: billToFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][billToFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][billToFldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][billToFldID].label+" ("+billToFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_bill_to_address_fields', line: nBillToIdx, value: billToFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_netsuite_fields', line: nBillToIdx, value: isNull(nSmartBOLShipmentUploadFields["salesord_bill_to_address_block"][billToFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_billto_static_fields', line: nBillToIdx, value: null });
                                nBillToIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_salesord_line_items")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"]).length > 0)
                    {
                        var nLineItemIdx = 0;
                        for(var lineItemFldID in nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"])
                        {
                            if(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"].hasOwnProperty(lineItemFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: lineItemFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][lineItemFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][lineItemFldID].max_size+'">'+nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][lineItemFldID].label+" ("+lineItemFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_item_fields', line: nLineItemIdx, value: lineItemFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_netsuite_fields', line: nLineItemIdx, value: isNull(nSmartBOLShipmentUploadFields["salesord_shipment_line_item_fields"][lineItemFldID].ns_value) });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_salesord_line_static_fields', line: nLineItemIdx, value: null });
                                nLineItemIdx++;
                            }
                        }
                    }
                }
                if(nIsFields == "smartbol_pdf_download")
                {
                    if(Object.keys(nSmartBOLShipmentUploadFields["pdf_download_fields"]).length > 0)
                    {
                        var nPDFDownIdx = 0;
                        for(var lineItemFldID in nSmartBOLShipmentUploadFields["pdf_download_fields"])
                        {
                            if(nSmartBOLShipmentUploadFields["pdf_download_fields"].hasOwnProperty(lineItemFldID))
                            {
                                nSmartBOLFields.addSelectOption({ value: lineItemFldID, text: '<p title="Req: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].req+', Max Size: '+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].max_size+'">'+nSmartBOLShipmentUploadFields["pdf_download_fields"][lineItemFldID].label+" ("+lineItemFldID+")"+'</p>' });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_si_pdf_download_fields', line: nPDFDownIdx, value: lineItemFldID });
                                objSublists.setSublistValue({ id: 'custpage_smartbol_sig_pdf_down_ns_fields', line: nPDFDownIdx, value: null });
                                nPDFDownIdx++;
                            }
                        }
                    }
                }
            }
        }
        catch (err) {
            log.error({ title: strDebugTitle+" setSubListDataValues Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
    }
    function getSmartBOLIntegrationSetupDetails()
    {
        var rtnData = { "recordid": "", "isactive_fulfill_shipmentupload": "", "isactive_fulfill_shipmentupload_btn": "", "isactive_salesord_shipmentupload": "", "isactive_salesord_shipmentupload_btn": "", "hide_fulfill_popupresponse": "", "hide_fulfill_popupresponse_btn": "", "hide_salesord_popupresponse": "", "hide_salesord_popupresponse_btn": "", "isactive_pdfdownload": "", "smartbol_account_type": "", "smartbol_integration_sid": "", "smartbol_integration_key": "", "smartbol_fulfill_shipment_upload_fields": {}, "smartbol_salesord_shipment_upload_fields": {} };
        try
        {
            var nSmartBOLIntegrationSetupSearchResults = search.create({
                type: "customrecord_smartbol_integration_setup",
                filters: ["isinactive","is","F"],
                columns:
                [
                    search.createColumn({name: "internalid", label: "Internal ID"}),
                    search.createColumn({name: "custrecord_smartbol_activeshipmentupload", label: "Is Active Shipment Upload"}),
                    search.createColumn({name: "custrecord_smartbol_if_activeshipup_btn", label: "Is Active Shipment Upload (Button Trigger)"}),
                    search.createColumn({name: "custrecord_smartbol_so_activeshipupload", label: "Is Active Shipment Upload SO"}),
                    search.createColumn({name: "custrecord_smartbol_so_activeshipup_btn", label: "Is Active Shipment Upload SO (Button Trigger)"}),
                    search.createColumn({name: "custrecord_smartbol_hide_popup_response", label: "Hide In Popup Response"}),
                    search.createColumn({name: "custrecord_smartbol_if_hide_response_btn", label: "Hide In Popup Response (Button Trigger)"}),
                    search.createColumn({name: "custrecord_smartbol_so_hide_pop_response", label: "Hide In Popup Response SO"}),
                    search.createColumn({name: "custrecord_smartbol_so_hide_response_btn", label: "Hide In Popup Response SO (Button Trigger)"}),
                    search.createColumn({name: "custrecord_smartbol_active_pdf_download", label: "Is Active PDF Download"}),
                    search.createColumn({name: "custrecord_smartbol_account_type", label: "SmartBOL Account Type"}),
                    search.createColumn({name: "custrecord_smartbol_integration_sid", label: "Integration SID"}),
                    search.createColumn({name: "custrecord_smartbol_integration_key", label: "Integration KEY"}),
                    search.createColumn({name: "custrecord_smartbol_shipment_up_fields", label: "SmartBOL Shipment Upload Fields"}),
                    search.createColumn({name: "custrecord_smartbol_so_shipment_up_flds", label: "SmartBOL Shipment Upload SO Fields"})
                ]
            }).run().getRange({start:0,end:1000});
            log.debug({ title: strDebugTitle, details: "nSmartBOLIntegrationSetupSearchResults : "+nSmartBOLIntegrationSetupSearchResults.length });
            if(nSmartBOLIntegrationSetupSearchResults.length > 0)
            {
                rtnData["recordid"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "internalid" });
                rtnData["isactive_fulfill_shipmentupload"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_activeshipmentupload" });
                rtnData["isactive_fulfill_shipmentupload_btn"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_if_activeshipup_btn" });
                rtnData["isactive_salesord_shipmentupload"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_activeshipupload" });
                rtnData["isactive_salesord_shipmentupload_btn"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_activeshipup_btn" });
                rtnData["hide_fulfill_popupresponse"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_hide_popup_response" });
                rtnData["hide_fulfill_popupresponse_btn"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_if_hide_response_btn" });
                rtnData["hide_salesord_popupresponse"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_hide_pop_response" });
                rtnData["hide_salesord_popupresponse_btn"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_hide_response_btn" });
                rtnData["isactive_pdfdownload"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_active_pdf_download" });
                rtnData["smartbol_account_type"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_account_type" });
                rtnData["smartbol_integration_sid"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_integration_sid" });
                rtnData["smartbol_integration_key"] = nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_integration_key" });
                if(isThereValue(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_shipment_up_fields" }))) {
                    rtnData["smartbol_fulfill_shipment_upload_fields"] = JSON.parse(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_shipment_up_fields" }));
                }
                if(isThereValue(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_shipment_up_flds" }))) {
                    rtnData["smartbol_salesord_shipment_upload_fields"] = JSON.parse(nSmartBOLIntegrationSetupSearchResults[0].getValue({ name: "custrecord_smartbol_so_shipment_up_flds" }));
                }
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (getSmartBOLIntegrationSetupDetails) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        return rtnData;
    }
    function getNetSuiteShipmentFields()
    {
        var rtnData = { "body_fields": {}, "line_fields": {} };
        try
        {
            var nNSRecordTypes = [ "itemfulfillment", "salesorder", "customer", "company", "subsidiary" ];
            if(nNSRecordTypes.length > 0)
            {
                var nStrJSLine = { "itemfulfillment": { "item": {}, "shipping_address": {} }, "salesorder": { "item": {}, "shipping_address": {} }, "customer": { "shipping_address": {}, "billing_address": {} }, "company": { "main": {}, "address": {}, "shipping_address": {} }, "subsidiary": { "address": {}, "shipping_address": {} } };
                var nStrJSBody = { "itemfulfillment": {}, "salesorder": {}, "customer": {}, "company": {} };
                for(var x=0; x<nNSRecordTypes.length; x++)
                {
                    if(nNSRecordTypes[x] == "company")
                    {
                        var nComJSBody = {
                            "mainaddress_text": { "id": "mainaddress_text", "label": "Address", "type": "text" },
                            "shippingaddress_text": { "id": "shippingaddress_text", "label": "Shipping Address", "type": "text" },
                            "returnaddress_text": { "id": "returnaddress_text", "label": "Return Address", "type": "text" }
                        };
                        nStrJSBody[nNSRecordTypes[x]] = nComJSBody
                        var nComJSLine = {
                            "attention": { "id": "attention", "label": "Attention", "type": "text" },
                            "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                            "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                            "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                            "city": { "id": "city", "label": "City", "type": "text" },
                            "state": { "id": "state", "label": "State", "type": "text" },
                            "zip": { "id": "zip", "label": "Zip", "type": "text" },
                            "country": { "id": "country", "label": "Country", "type": "text" }
                        };
                        nStrJSLine[nNSRecordTypes[x]]["address"] = nComJSLine;
                        var nComShipJSLine = {
                            "attention": { "id": "attention", "label": "Attention", "type": "text" },
                            "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                            "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                            "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                            "city": { "id": "city", "label": "City", "type": "text" },
                            "state": { "id": "state", "label": "State", "type": "text" },
                            "zip": { "id": "zip", "label": "Zip", "type": "text" },
                            "country": { "id": "country", "label": "Country", "type": "text" }
                        };
                        nStrJSLine[nNSRecordTypes[x]]["shipping_address"] = nComShipJSLine;
                        var nComMainJSLine = {
                            "companyname": { "id": "companyname", "label": "Company Name", "type": "text" },
                            "companyid": { "id": "companyid", "label": "Account ID", "type": "text" }
                        };
                        nStrJSLine[nNSRecordTypes[x]]["main"] = nComMainJSLine;
                    }
                    else if(nNSRecordTypes[x] == "subsidiary")
                    {
                        var nComJSLine = {
                            "attention": { "id": "attention", "label": "Attention", "type": "text" },
                            "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                            "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                            "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                            "city": { "id": "city", "label": "City", "type": "text" },
                            "state": { "id": "state", "label": "State", "type": "text" },
                            "zip": { "id": "zip", "label": "Zip", "type": "text" },
                            "country": { "id": "country", "label": "Country", "type": "text" }
                        };
                        nStrJSLine[nNSRecordTypes[x]]["address"] = nComJSLine;
                        var nComShipJSLine = {
                            "attention": { "id": "attention", "label": "Attention", "type": "text" },
                            "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                            "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                            "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                            "city": { "id": "city", "label": "City", "type": "text" },
                            "state": { "id": "state", "label": "State", "type": "text" },
                            "zip": { "id": "zip", "label": "Zip", "type": "text" },
                            "country": { "id": "country", "label": "Country", "type": "text" }
                        };
                        nStrJSLine[nNSRecordTypes[x]]["shipping_address"] = nComShipJSLine;
                    }
                    else
                    {
                        var objRecord = record.create({ type: nNSRecordTypes[x], isDynamic: true });
                        var objBodyFields = objRecord.getFields();
                        log.debug({ title: strDebugTitle, details: "objBodyFields ["+nNSRecordTypes[x]+"] : "+objBodyFields.length });
                        if(objBodyFields.length > 0)
                        {
                            var nStrJS = {};
                            for(var f=0; f<objBodyFields.length; f++)
                            {
                                var objRecField = objRecord.getField({ fieldId: objBodyFields[f] });
                                if(isThereValue(objRecField))
                                {
                                    if(isThereValue(objRecField.label) && objRecField.id != "_eml_nkey_") {
                                        nStrJS[objRecField.id] = objRecField;
                                    }
                                }
                            }
                            nStrJSBody[nNSRecordTypes[x]] = nStrJS;
                        }
                        if(nNSRecordTypes[x] != "customer")
                        {
                            var objSublist = objRecord.getSublist({ sublistId: "item" });
                            if(isThereValue(objSublist))
                            {
                                var nObjSublistFields = objRecord.getSublistFields({ sublistId: "item" });
                                if(isThereValue(nObjSublistFields))
                                {
                                    var nStrLineJS = {};
                                    for(var c=0; c<nObjSublistFields.length; c++)
                                    {
                                        var nColumnObj = objSublist.getColumn({ fieldId: nObjSublistFields[c] });
                                        if(isThereValue(nColumnObj) && Object.keys(nColumnObj).length > 0)
                                        {
                                            if(isThereValue(nColumnObj.label)) {
                                                nStrLineJS[nColumnObj.id] = nColumnObj;
                                            }
                                        }
                                    }
                                    nStrJSLine[nNSRecordTypes[x]]["item"] = nStrLineJS;
                                }   
                            }
                            if(nNSRecordTypes[x] == "itemfulfillment")
                            {
                                var nFulfilShipJSLine = {
                                    "companyname": { "id": "companyname", "label": "Company Name", "type": "text" },
                                    "attention": { "id": "attention", "label": "Attention", "type": "text" },
                                    "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                                    "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                                    "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                                    "city": { "id": "city", "label": "City", "type": "text" },
                                    "state": { "id": "state", "label": "State", "type": "text" },
                                    "zip": { "id": "zip", "label": "Zip", "type": "text" },
                                    "country": { "id": "country", "label": "Country", "type": "text" }
                                };
                                nStrJSLine[nNSRecordTypes[x]]["shipping_address"] = nFulfilShipJSLine;
                            }
                            if(nNSRecordTypes[x] == "salesorder")
                            {
                                var nSalesOrdShipJSLine = {
                                    "companyname": { "id": "companyname", "label": "Company Name", "type": "text" },
                                    "attention": { "id": "attention", "label": "Attention", "type": "text" },
                                    "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                                    "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                                    "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                                    "city": { "id": "city", "label": "City", "type": "text" },
                                    "state": { "id": "state", "label": "State", "type": "text" },
                                    "zip": { "id": "zip", "label": "Zip", "type": "text" },
                                    "country": { "id": "country", "label": "Country", "type": "text" }
                                };
                                nStrJSLine[nNSRecordTypes[x]]["shipping_address"] = nSalesOrdShipJSLine;
                            }
                        }
                        else
                        {
                            var nCustShipJSLine = {
                                "companyname": { "id": "companyname", "label": "Company Name", "type": "text" },
                                "attention": { "id": "attention", "label": "Attention", "type": "text" },
                                "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                                "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                                "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                                "city": { "id": "city", "label": "City", "type": "text" },
                                "state": { "id": "state", "label": "State", "type": "text" },
                                "zip": { "id": "zip", "label": "Zip", "type": "text" },
                                "country": { "id": "country", "label": "Country", "type": "text" }
                            };
                            nStrJSLine[nNSRecordTypes[x]]["shipping_address"] = nCustShipJSLine;
                            var nCustBillJSLine = {
                                "companyname": { "id": "companyname", "label": "Company Name", "type": "text" },
                                "attention": { "id": "attention", "label": "Attention", "type": "text" },
                                "addressee": { "id": "addressee", "label": "Addressee", "type": "text" },
                                "addr1": { "id": "addr1", "label": "Address 1", "type": "text" },
                                "addr2": { "id": "addr2", "label": "Address 2", "type": "text" },
                                "city": { "id": "city", "label": "City", "type": "text" },
                                "state": { "id": "state", "label": "State", "type": "text" },
                                "zip": { "id": "zip", "label": "Zip", "type": "text" },
                                "country": { "id": "country", "label": "Country", "type": "text" }
                            };
                            nStrJSLine[nNSRecordTypes[x]]["billing_address"] = nCustBillJSLine;
                        }
                    }
                }
                rtnData["body_fields"] = nStrJSBody;
                rtnData["line_fields"] = nStrJSLine;
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (getNetSuiteShipmentFields) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        return rtnData;
    }
    function getListOfNetSuiteFields(nNetSuiteBodyFields, nNetSuiteLineFields)
    {
        var rtnData = [];
        try
        {
            if(Object.keys(nNetSuiteBodyFields).length > 0)
            {
                for(var recordTypeID in nNetSuiteBodyFields)
                {
                    if(nNetSuiteBodyFields.hasOwnProperty(recordTypeID))
                    {
                        if(recordTypeID == "itemfulfillment")
                        {
                            if(Object.keys(nNetSuiteBodyFields[recordTypeID]).length > 0)
                            {
                                for(var bodyFieldID in nNetSuiteBodyFields[recordTypeID])
                                {
                                    if(nNetSuiteBodyFields[recordTypeID].hasOwnProperty(bodyFieldID)) {
                                        rtnData.push({
                                            "id": recordTypeID+"___"+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id,
                                            "label": "Item Fulfillment: "+nNetSuiteBodyFields[recordTypeID][bodyFieldID].label+" ("+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id+")"
                                        })
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "salesorder")
                        {
                            if(Object.keys(nNetSuiteBodyFields[recordTypeID]).length > 0)
                            {
                                for(var bodyFieldID in nNetSuiteBodyFields[recordTypeID])
                                {
                                    if(nNetSuiteBodyFields[recordTypeID].hasOwnProperty(bodyFieldID)) {
                                        rtnData.push({
                                            "id": recordTypeID+"___"+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id,
                                            "label": "Sales Order: "+nNetSuiteBodyFields[recordTypeID][bodyFieldID].label+" ("+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id+")"
                                        })
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "customer")
                        {
                            if(Object.keys(nNetSuiteBodyFields[recordTypeID]).length > 0)
                            {
                                for(var bodyFieldID in nNetSuiteBodyFields[recordTypeID])
                                {
                                    if(nNetSuiteBodyFields[recordTypeID].hasOwnProperty(bodyFieldID)) {
                                        rtnData.push({
                                            "id": recordTypeID+"___"+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id,
                                            "label": "Customer: "+nNetSuiteBodyFields[recordTypeID][bodyFieldID].label+" ("+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id+")"
                                        })
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "company")
                        {
                            if(Object.keys(nNetSuiteBodyFields[recordTypeID]).length > 0)
                            {
                                for(var bodyFieldID in nNetSuiteBodyFields[recordTypeID])
                                {
                                    if(nNetSuiteBodyFields[recordTypeID].hasOwnProperty(bodyFieldID)) {
                                        rtnData.push({
                                            "id": recordTypeID+"___"+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id,
                                            "label": "Company: "+nNetSuiteBodyFields[recordTypeID][bodyFieldID].label+" ("+nNetSuiteBodyFields[recordTypeID][bodyFieldID].id+")"
                                        })
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if(Object.keys(nNetSuiteLineFields).length > 0)
            {
                for(var recordTypeID in nNetSuiteLineFields)
                {
                    if(nNetSuiteLineFields.hasOwnProperty(recordTypeID))
                    {
                        if(recordTypeID == "itemfulfillment")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "item")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Item Fulfillment: Item: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "salesorder")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "item")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Sales Order: Item: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (getListOfNetSuiteSLineFields) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        if(rtnData.length > 0)
        {
            rtnData.sort(function(a, b) {
                var textA = a.label.toUpperCase();
                var textB = b.label.toUpperCase();
                return (textA < textB) ? -1 : (textA > textB) ? 1 : 0;
            });
        }
        return rtnData;
    }
    function getListOfNetSuiteAddressFields(nNetSuiteLineFields)
    {
        var rtnData = [];
        try
        {
            if(Object.keys(nNetSuiteLineFields).length > 0)
            {
                for(var recordTypeID in nNetSuiteLineFields)
                {
                    if(nNetSuiteLineFields.hasOwnProperty(recordTypeID))
                    {
                        if(recordTypeID == "itemfulfillment")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "shipping_address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Item Fulfillment: Shipping Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        else if (recordTypeID == "salesorder") 
                        {
                            if (Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0) 
                            {
                                for (var lineID in nNetSuiteLineFields[recordTypeID]) 
                                {
                                    if (nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID)) 
                                    {
                                        if (lineID == "shipping_address") 
                                        {
                                            if (Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0) 
                                            {
                                                for (var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID]) 
                                                {
                                                    if (nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID + "___" + lineID + "___" + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Sales Order: Shipping Address: " + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label + " (" + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id + ")"
                                                        });
                                                    }
                                                }
                                            }
                                        }
                                        if (lineID == "billing_address") 
                                        {
                                            if (Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0) 
                                            {
                                                for (var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID]) 
                                                {
                                                    if (nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID + "___" + lineID + "___" + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Sales Order: Billing Address: " + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label + " (" + nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id + ")"
                                                        });
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "customer")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "shipping_address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Customer: Shipping Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                        if(lineID == "billing_address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Customer: Billing Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "company")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "main")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Company: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                        else if(lineID == "address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Company: Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                        if(lineID == "shipping_address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Company: Shipping Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        else if(recordTypeID == "subsidiary")
                        {
                            if(Object.keys(nNetSuiteLineFields[recordTypeID]).length > 0)
                            {
                                for(var lineID in nNetSuiteLineFields[recordTypeID])
                                {
                                    if(nNetSuiteLineFields[recordTypeID].hasOwnProperty(lineID))
                                    {
                                        if(lineID == "address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Subsidiary: Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                        if(lineID == "shipping_address")
                                        {
                                            if(Object.keys(nNetSuiteLineFields[recordTypeID][lineID]).length > 0)
                                            {
                                                for(var lineFieldID in nNetSuiteLineFields[recordTypeID][lineID])
                                                {
                                                    if(nNetSuiteLineFields[recordTypeID][lineID].hasOwnProperty(lineFieldID)) {
                                                        rtnData.push({
                                                            "id": recordTypeID+"___"+lineID+"___"+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id,
                                                            "label": "Subsidiary: Shipping Address: "+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].label+" ("+nNetSuiteLineFields[recordTypeID][lineID][lineFieldID].id+")"
                                                        })
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (getNetSuiteShipmentFields) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        if(rtnData.length > 0)
        {
            rtnData.sort(function(a, b) {
                var textA = a.label.toUpperCase();
                var textB = b.label.toUpperCase();
                return (textA < textB) ? -1 : (textA > textB) ? 1 : 0;
            });
        }
        return rtnData;
    }
    function getListOfAllNetSuiteFields(nListOfNetSuiteFields, nListOfNetSuiteAddressFields)
    {
        var rtnData = [];
        try
        {
            if(nListOfNetSuiteFields.length > 0) {
                for(var p=0; p<nListOfNetSuiteFields.length; p++) {
                    rtnData.push({ "id": nListOfNetSuiteFields[p].id, "label": nListOfNetSuiteFields[p].label });
                }
            }
            if(nListOfNetSuiteAddressFields.length > 0) {
                for(var k=0; k<nListOfNetSuiteAddressFields.length; k++) {
                    rtnData.push({ "id": nListOfNetSuiteAddressFields[k].id, "label": nListOfNetSuiteAddressFields[k].label });
                }
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (getListOfAllNetSuiteFields) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        if(rtnData.length > 0)
        {
            rtnData.sort(function(p, k) {
                var textP = p.label.toUpperCase();
                var textK = k.label.toUpperCase();
                return (textP < textK) ? -1 : (textP > textK) ? 1 : 0;
            });
        }
        return rtnData;
    }
    function checkExistingRecords()
    {
        var rtnData = { "resFlg": false, "recId": "" };
        try
        {
            var nExistingSearchResults = search.create({
                type: "customrecord_smartbol_integration_setup",
                filters: ["isinactive","is","F"],
                columns:
                [
                    search.createColumn({name: "internalid", label: "Internal ID"})
                ]
            }).run().getRange({start:0,end:1000});
            log.debug({ title: strDebugTitle, details: "nExistingSearchResults : "+nExistingSearchResults.length });
            if(nExistingSearchResults.length > 0) {
                rtnData["resFlg"] = true;
                rtnData["recId"] = nExistingSearchResults[0].getValue({ name: "internalid" });
            }
        }
        catch(err) {
            log.error({ title: strDebugTitle+" (checkExistingRecords) Error", details: JSON.stringify({ error: { code: err.name, message: err.message } }) });
        }
        return rtnData;
    }
    function isThereValue(value)
    {
        if (value != null && value != 'null' && value != '' && value != undefined && value != 'undefined' && value != 'NaN' && value != ' ') {
            return true;
        } else {
            return false;
        }
    }
    function isNull(value)
    {
        if (value == null || value == 'null' || value == '' || value == undefined || value == 'undefined' || value == 'NaN' || value == ' ') {
            return null;
        } else {
          return value;
        }
    }
    function isEmpty(value)
    {
        if (value == null || value == 'null' || value == '' || value == undefined || value == 'undefined' || value == 'NaN' || value == ' ') {
            return "";
        } else {
          return value;
        }
    }
    return {
        onRequest: onRequest
    };
});