// AUTO-GENERATED from docs/api-reference/API_HTTP_ROUTER.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-http-router",
  "title": "API Reference — HTTP, Router & Node",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node (265 exports).",
  "keywords": [
    "api",
    "http",
    "router",
    "node",
    "createRouter",
    "createHttpErrorHandler",
    "defineController"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internalhttp",
      "text": "`@rovixjs-internal/http`",
      "level": 2
    },
    {
      "id": "badrequesterror",
      "text": "`BadRequestError`",
      "level": 3
    },
    {
      "id": "bodyparser",
      "text": "`bodyParser`",
      "level": 3
    },
    {
      "id": "bodyparseroptions",
      "text": "`BodyParserOptions`",
      "level": 3
    },
    {
      "id": "bodyreaderoptions",
      "text": "`BodyReaderOptions`",
      "level": 3
    },
    {
      "id": "composedmiddleware",
      "text": "`ComposedMiddleware`",
      "level": 3
    },
    {
      "id": "composemiddleware",
      "text": "`composeMiddleware`",
      "level": 3
    },
    {
      "id": "conflicterror",
      "text": "`ConflictError`",
      "level": 3
    },
    {
      "id": "createbodyparsermiddleware",
      "text": "`createBodyParserMiddleware`",
      "level": 3
    },
    {
      "id": "createhttperrorhandler",
      "text": "`createHttpErrorHandler`",
      "level": 3
    },
    {
      "id": "createhttperrorhandleroptions",
      "text": "`CreateHttpErrorHandlerOptions`",
      "level": 3
    },
    {
      "id": "defaultmaxbodybytes",
      "text": "`DEFAULT_MAX_BODY_BYTES`",
      "level": 3
    },
    {
      "id": "defaultmaxfields",
      "text": "`DEFAULT_MAX_FIELDS`",
      "level": 3
    },
    {
      "id": "defaultmaxfieldssize",
      "text": "`DEFAULT_MAX_FIELDS_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfilesize",
      "text": "`DEFAULT_MAX_FILE_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfiles",
      "text": "`DEFAULT_MAX_FILES`",
      "level": 3
    },
    {
      "id": "defaultmaxmultipartbytes",
      "text": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "level": 3
    },
    {
      "id": "defaulthttpserverconfiguration",
      "text": "`defaultHttpServerConfiguration`",
      "level": 3
    },
    {
      "id": "empty",
      "text": "`empty`",
      "level": 3
    },
    {
      "id": "emptyresponse",
      "text": "`emptyResponse`",
      "level": 3
    },
    {
      "id": "errorlogevent",
      "text": "`ErrorLogEvent`",
      "level": 3
    },
    {
      "id": "forbiddenerror",
      "text": "`ForbiddenError`",
      "level": 3
    },
    {
      "id": "getcachedbody",
      "text": "`getCachedBody`",
      "level": 3
    },
    {
      "id": "getstatustitle",
      "text": "`getStatusTitle`",
      "level": 3
    },
    {
      "id": "html",
      "text": "`html`",
      "level": 3
    },
    {
      "id": "htmlresponse",
      "text": "`htmlResponse`",
      "level": 3
    },
    {
      "id": "httpadaptererror",
      "text": "`HttpAdapterError`",
      "level": 3
    },
    {
      "id": "httperror",
      "text": "`HttpError`",
      "level": 3
    },
    {
      "id": "httperrorhandler",
      "text": "`HttpErrorHandler`",
      "level": 3
    },
    {
      "id": "httperroroptions",
      "text": "`HttpErrorOptions`",
      "level": 3
    },
    {
      "id": "httphandler",
      "text": "`HttpHandler`",
      "level": 3
    },
    {
      "id": "httpmiddleware",
      "text": "`HttpMiddleware`",
      "level": 3
    },
    {
      "id": "httprequest",
      "text": "`HttpRequest`",
      "level": 3
    },
    {
      "id": "httprequestheadervalue",
      "text": "`HttpRequestHeaderValue`",
      "level": 3
    },
    {
      "id": "httpresponse",
      "text": "`HttpResponse`",
      "level": 3
    },
    {
      "id": "httpresponseerror",
      "text": "`HttpResponseError`",
      "level": 3
    },
    {
      "id": "httpresponseheadervalue",
      "text": "`HttpResponseHeaderValue`",
      "level": 3
    },
    {
      "id": "httpresponseinit",
      "text": "`HttpResponseInit`",
      "level": 3
    },
    {
      "id": "httpserveradapter",
      "text": "`HttpServerAdapter`",
      "level": 3
    },
    {
      "id": "httpserveraddress",
      "text": "`HttpServerAddress`",
      "level": 3
    },
    {
      "id": "httpserverconfiguration",
      "text": "`HttpServerConfiguration`",
      "level": 3
    },
    {
      "id": "httpserverconfigurationerror",
      "text": "`HttpServerConfigurationError`",
      "level": 3
    },
    {
      "id": "httpserverconfigurationinput",
      "text": "`HttpServerConfigurationInput`",
      "level": 3
    },
    {
      "id": "httpservershutdownerror",
      "text": "`HttpServerShutdownError`",
      "level": 3
    },
    {
      "id": "httpserverstartuperror",
      "text": "`HttpServerStartupError`",
      "level": 3
    },
    {
      "id": "httpserverstate",
      "text": "`HttpServerState`",
      "level": 3
    },
    {
      "id": "httpserverstateerror",
      "text": "`HttpServerStateError`",
      "level": 3
    },
    {
      "id": "internalservererror",
      "text": "`InternalServerError`",
      "level": 3
    },
    {
      "id": "isjsonmediatype",
      "text": "`isJsonMediaType`",
      "level": 3
    },
    {
      "id": "ismultipartmediatype",
      "text": "`isMultipartMediaType`",
      "level": 3
    },
    {
      "id": "istextmediatype",
      "text": "`isTextMediaType`",
      "level": 3
    },
    {
      "id": "isurlencodedmediatype",
      "text": "`isUrlEncodedMediaType`",
      "level": 3
    },
    {
      "id": "json",
      "text": "`json`",
      "level": 3
    },
    {
      "id": "jsonbodyoptions",
      "text": "`JsonBodyOptions`",
      "level": 3
    },
    {
      "id": "jsonresponse",
      "text": "`jsonResponse`",
      "level": 3
    },
    {
      "id": "methodnotallowederror",
      "text": "`MethodNotAllowedError`",
      "level": 3
    },
    {
      "id": "middlewarecontinuationerror",
      "text": "`MiddlewareContinuationError`",
      "level": 3
    },
    {
      "id": "middlewarecontinuationfailure",
      "text": "`MiddlewareContinuationFailure`",
      "level": 3
    },
    {
      "id": "middlewarenext",
      "text": "`MiddlewareNext`",
      "level": 3
    },
    {
      "id": "multipartbodyoptions",
      "text": "`MultipartBodyOptions`",
      "level": 3
    },
    {
      "id": "multipartdata",
      "text": "`MultipartData`",
      "level": 3
    },
    {
      "id": "multipartfile",
      "text": "`MultipartFile`",
      "level": 3
    },
    {
      "id": "multipartoptions",
      "text": "`MultipartOptions`",
      "level": 3
    },
    {
      "id": "notfounderror",
      "text": "`NotFoundError`",
      "level": 3
    },
    {
      "id": "parsebodyoptions",
      "text": "`ParseBodyOptions`",
      "level": 3
    },
    {
      "id": "parsedmediatype",
      "text": "`ParsedMediaType`",
      "level": 3
    },
    {
      "id": "parsemediatype",
      "text": "`parseMediaType`",
      "level": 3
    },
    {
      "id": "parsemultipartbuffer",
      "text": "`parseMultipartBuffer`",
      "level": 3
    },
    {
      "id": "parsequerystring",
      "text": "`parseQueryString`",
      "level": 3
    },
    {
      "id": "parserequestbody",
      "text": "`parseRequestBody`",
      "level": 3
    },
    {
      "id": "payloadtoolargeerror",
      "text": "`PayloadTooLargeError`",
      "level": 3
    },
    {
      "id": "problemdetails",
      "text": "`ProblemDetails`",
      "level": 3
    },
    {
      "id": "readbodybuffer",
      "text": "`readBodyBuffer`",
      "level": 3
    },
    {
      "id": "readjsonbody",
      "text": "`readJsonBody`",
      "level": 3
    },
    {
      "id": "readmultipartbody",
      "text": "`readMultipartBody`",
      "level": 3
    },
    {
      "id": "readtextbody",
      "text": "`readTextBody`",
      "level": 3
    },
    {
      "id": "readurlencodedbody",
      "text": "`readUrlEncodedBody`",
      "level": 3
    },
    {
      "id": "redirect",
      "text": "`redirect`",
      "level": 3
    },
    {
      "id": "redirectresponse",
      "text": "`redirectResponse`",
      "level": 3
    },
    {
      "id": "requesttimeouterror",
      "text": "`RequestTimeoutError`",
      "level": 3
    },
    {
      "id": "resolvehttpserverconfiguration",
      "text": "`resolveHttpServerConfiguration`",
      "level": 3
    },
    {
      "id": "sanitizefilename",
      "text": "`sanitizeFilename`",
      "level": 3
    },
    {
      "id": "serviceunavailableerror",
      "text": "`ServiceUnavailableError`",
      "level": 3
    },
    {
      "id": "setcachedbody",
      "text": "`setCachedBody`",
      "level": 3
    },
    {
      "id": "text",
      "text": "`text`",
      "level": 3
    },
    {
      "id": "textbodyoptions",
      "text": "`TextBodyOptions`",
      "level": 3
    },
    {
      "id": "textresponse",
      "text": "`textResponse`",
      "level": 3
    },
    {
      "id": "toomanyrequestserror",
      "text": "`TooManyRequestsError`",
      "level": 3
    },
    {
      "id": "unauthorizederror",
      "text": "`UnauthorizedError`",
      "level": 3
    },
    {
      "id": "unprocessableentityerror",
      "text": "`UnprocessableEntityError`",
      "level": 3
    },
    {
      "id": "unsupportedmediatypeerror",
      "text": "`UnsupportedMediaTypeError`",
      "level": 3
    },
    {
      "id": "urlencodedbodyoptions",
      "text": "`UrlEncodedBodyOptions`",
      "level": 3
    },
    {
      "id": "validatemultipartboundary",
      "text": "`validateMultipartBoundary`",
      "level": 3
    },
    {
      "id": "@rovixjs-internalrouter",
      "text": "`@rovixjs-internal/router`",
      "level": 2
    },
    {
      "id": "bodyparser-2",
      "text": "`bodyParser`",
      "level": 3
    },
    {
      "id": "bodyparseroptions-2",
      "text": "`BodyParserOptions`",
      "level": 3
    },
    {
      "id": "bodyreaderoptions-2",
      "text": "`BodyReaderOptions`",
      "level": 3
    },
    {
      "id": "classconstructor",
      "text": "`ClassConstructor`",
      "level": 3
    },
    {
      "id": "controllerdefinitionbrand",
      "text": "`CONTROLLER_DEFINITION_BRAND`",
      "level": 3
    },
    {
      "id": "controlleractiondefinition",
      "text": "`ControllerActionDefinition`",
      "level": 3
    },
    {
      "id": "controlleractionmap",
      "text": "`ControllerActionMap`",
      "level": 3
    },
    {
      "id": "controlleractionoptions",
      "text": "`ControllerActionOptions`",
      "level": 3
    },
    {
      "id": "controllerdefinition",
      "text": "`ControllerDefinition`",
      "level": 3
    },
    {
      "id": "controlleroptions",
      "text": "`ControllerOptions`",
      "level": 3
    },
    {
      "id": "createbodyparsermiddleware-2",
      "text": "`createBodyParserMiddleware`",
      "level": 3
    },
    {
      "id": "createrouter",
      "text": "`createRouter`",
      "level": 3
    },
    {
      "id": "defaultmaxbodybytes-2",
      "text": "`DEFAULT_MAX_BODY_BYTES`",
      "level": 3
    },
    {
      "id": "defaultmaxfields-2",
      "text": "`DEFAULT_MAX_FIELDS`",
      "level": 3
    },
    {
      "id": "defaultmaxfieldssize-2",
      "text": "`DEFAULT_MAX_FIELDS_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfilesize-2",
      "text": "`DEFAULT_MAX_FILE_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfiles-2",
      "text": "`DEFAULT_MAX_FILES`",
      "level": 3
    },
    {
      "id": "defaultmaxmultipartbytes-2",
      "text": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "level": 3
    },
    {
      "id": "defaulthandlercontext",
      "text": "`DefaultHandlerContext`",
      "level": 3
    },
    {
      "id": "definecontroller",
      "text": "`defineController`",
      "level": 3
    },
    {
      "id": "extractparamnames",
      "text": "`ExtractParamNames`",
      "level": 3
    },
    {
      "id": "extractrouteparams",
      "text": "`ExtractRouteParams`",
      "level": 3
    },
    {
      "id": "getcachedbody-2",
      "text": "`getCachedBody`",
      "level": 3
    },
    {
      "id": "handlercontext",
      "text": "`HandlerContext`",
      "level": 3
    },
    {
      "id": "httprouter",
      "text": "`HttpRouter`",
      "level": 3
    },
    {
      "id": "isjsonmediatype-2",
      "text": "`isJsonMediaType`",
      "level": 3
    },
    {
      "id": "ismultipartmediatype-2",
      "text": "`isMultipartMediaType`",
      "level": 3
    },
    {
      "id": "istextmediatype-2",
      "text": "`isTextMediaType`",
      "level": 3
    },
    {
      "id": "isurlencodedmediatype-2",
      "text": "`isUrlEncodedMediaType`",
      "level": 3
    },
    {
      "id": "jsonbodyoptions-2",
      "text": "`JsonBodyOptions`",
      "level": 3
    },
    {
      "id": "multipartbodyoptions-2",
      "text": "`MultipartBodyOptions`",
      "level": 3
    },
    {
      "id": "multipartdata-2",
      "text": "`MultipartData`",
      "level": 3
    },
    {
      "id": "multipartfile-2",
      "text": "`MultipartFile`",
      "level": 3
    },
    {
      "id": "multipartoptions-2",
      "text": "`MultipartOptions`",
      "level": 3
    },
    {
      "id": "parsebodyoptions-2",
      "text": "`ParseBodyOptions`",
      "level": 3
    },
    {
      "id": "parsedmediatype-2",
      "text": "`ParsedMediaType`",
      "level": 3
    },
    {
      "id": "parsemediatype-2",
      "text": "`parseMediaType`",
      "level": 3
    },
    {
      "id": "parsemultipartbuffer-2",
      "text": "`parseMultipartBuffer`",
      "level": 3
    },
    {
      "id": "parserequestbody-2",
      "text": "`parseRequestBody`",
      "level": 3
    },
    {
      "id": "readbodybuffer-2",
      "text": "`readBodyBuffer`",
      "level": 3
    },
    {
      "id": "readjsonbody-2",
      "text": "`readJsonBody`",
      "level": 3
    },
    {
      "id": "readmultipartbody-2",
      "text": "`readMultipartBody`",
      "level": 3
    },
    {
      "id": "readtextbody-2",
      "text": "`readTextBody`",
      "level": 3
    },
    {
      "id": "readurlencodedbody-2",
      "text": "`readUrlEncodedBody`",
      "level": 3
    },
    {
      "id": "registercontroller",
      "text": "`registerController`",
      "level": 3
    },
    {
      "id": "routeconflicterror",
      "text": "`RouteConflictError`",
      "level": 3
    },
    {
      "id": "routecontext",
      "text": "`RouteContext`",
      "level": 3
    },
    {
      "id": "routedefinitionerror",
      "text": "`RouteDefinitionError`",
      "level": 3
    },
    {
      "id": "routegroupoptions",
      "text": "`RouteGroupOptions`",
      "level": 3
    },
    {
      "id": "routehandler",
      "text": "`RouteHandler`",
      "level": 3
    },
    {
      "id": "routeinfo",
      "text": "`RouteInfo`",
      "level": 3
    },
    {
      "id": "routematch",
      "text": "`RouteMatch`",
      "level": 3
    },
    {
      "id": "routemetadata",
      "text": "`RouteMetadata`",
      "level": 3
    },
    {
      "id": "routemethodnotallowedhandler",
      "text": "`RouteMethodNotAllowedHandler`",
      "level": 3
    },
    {
      "id": "routemiddleware",
      "text": "`RouteMiddleware`",
      "level": 3
    },
    {
      "id": "routeparameters",
      "text": "`RouteParameters`",
      "level": 3
    },
    {
      "id": "routeparametervalue",
      "text": "`RouteParameterValue`",
      "level": 3
    },
    {
      "id": "routeregistrationoptions",
      "text": "`RouteRegistrationOptions`",
      "level": 3
    },
    {
      "id": "routeregistry",
      "text": "`RouteRegistry`",
      "level": 3
    },
    {
      "id": "routerequesttargeterror",
      "text": "`RouteRequestTargetError`",
      "level": 3
    },
    {
      "id": "routererror",
      "text": "`RouterError`",
      "level": 3
    },
    {
      "id": "routeroptions",
      "text": "`RouterOptions`",
      "level": 3
    },
    {
      "id": "sanitizefilename-2",
      "text": "`sanitizeFilename`",
      "level": 3
    },
    {
      "id": "setcachedbody-2",
      "text": "`setCachedBody`",
      "level": 3
    },
    {
      "id": "standardhttpmethods",
      "text": "`STANDARD_HTTP_METHODS`",
      "level": 3
    },
    {
      "id": "standardhttpmethod",
      "text": "`StandardHttpMethod`",
      "level": 3
    },
    {
      "id": "textbodyoptions-2",
      "text": "`TextBodyOptions`",
      "level": 3
    },
    {
      "id": "urlencodedbodyoptions-2",
      "text": "`UrlEncodedBodyOptions`",
      "level": 3
    },
    {
      "id": "validatemultipartboundary-2",
      "text": "`validateMultipartBoundary`",
      "level": 3
    },
    {
      "id": "@rovixjs-internalnode",
      "text": "`@rovixjs-internal/node`",
      "level": 2
    },
    {
      "id": "badrequesterror-2",
      "text": "`BadRequestError`",
      "level": 3
    },
    {
      "id": "bodyparser-3",
      "text": "`bodyParser`",
      "level": 3
    },
    {
      "id": "bodyparseroptions-3",
      "text": "`BodyParserOptions`",
      "level": 3
    },
    {
      "id": "bodyreaderoptions-3",
      "text": "`BodyReaderOptions`",
      "level": 3
    },
    {
      "id": "classconstructor-2",
      "text": "`ClassConstructor`",
      "level": 3
    },
    {
      "id": "conflicterror-2",
      "text": "`ConflictError`",
      "level": 3
    },
    {
      "id": "controlleractiondefinition-2",
      "text": "`ControllerActionDefinition`",
      "level": 3
    },
    {
      "id": "controlleractionmap-2",
      "text": "`ControllerActionMap`",
      "level": 3
    },
    {
      "id": "controlleractionoptions-2",
      "text": "`ControllerActionOptions`",
      "level": 3
    },
    {
      "id": "controllerdefinition-2",
      "text": "`ControllerDefinition`",
      "level": 3
    },
    {
      "id": "controlleroptions-2",
      "text": "`ControllerOptions`",
      "level": 3
    },
    {
      "id": "createapplication",
      "text": "`createApplication`",
      "level": 3
    },
    {
      "id": "createbodyparsermiddleware-3",
      "text": "`createBodyParserMiddleware`",
      "level": 3
    },
    {
      "id": "createhttperrorhandler-2",
      "text": "`createHttpErrorHandler`",
      "level": 3
    },
    {
      "id": "createhttperrorhandleroptions-2",
      "text": "`CreateHttpErrorHandlerOptions`",
      "level": 3
    },
    {
      "id": "createnodehttpapplication",
      "text": "`createNodeHttpApplication`",
      "level": 3
    },
    {
      "id": "createnodehttpserver",
      "text": "`createNodeHttpServer`",
      "level": 3
    },
    {
      "id": "createrouter-2",
      "text": "`createRouter`",
      "level": 3
    },
    {
      "id": "defaultmaxbodybytes-3",
      "text": "`DEFAULT_MAX_BODY_BYTES`",
      "level": 3
    },
    {
      "id": "defaultmaxfields-3",
      "text": "`DEFAULT_MAX_FIELDS`",
      "level": 3
    },
    {
      "id": "defaultmaxfieldssize-3",
      "text": "`DEFAULT_MAX_FIELDS_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfilesize-3",
      "text": "`DEFAULT_MAX_FILE_SIZE`",
      "level": 3
    },
    {
      "id": "defaultmaxfiles-3",
      "text": "`DEFAULT_MAX_FILES`",
      "level": 3
    },
    {
      "id": "defaultmaxmultipartbytes-3",
      "text": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "level": 3
    },
    {
      "id": "definecontroller-2",
      "text": "`defineController`",
      "level": 3
    },
    {
      "id": "empty-2",
      "text": "`empty`",
      "level": 3
    },
    {
      "id": "emptyresponse-2",
      "text": "`emptyResponse`",
      "level": 3
    },
    {
      "id": "errorlogevent-2",
      "text": "`ErrorLogEvent`",
      "level": 3
    },
    {
      "id": "extractparamnames-2",
      "text": "`ExtractParamNames`",
      "level": 3
    },
    {
      "id": "extractrouteparams-2",
      "text": "`ExtractRouteParams`",
      "level": 3
    },
    {
      "id": "forbiddenerror-2",
      "text": "`ForbiddenError`",
      "level": 3
    },
    {
      "id": "getcachedbody-3",
      "text": "`getCachedBody`",
      "level": 3
    },
    {
      "id": "getstatustitle-2",
      "text": "`getStatusTitle`",
      "level": 3
    },
    {
      "id": "handlercontext-2",
      "text": "`HandlerContext`",
      "level": 3
    },
    {
      "id": "html-2",
      "text": "`html`",
      "level": 3
    },
    {
      "id": "htmlresponse-2",
      "text": "`htmlResponse`",
      "level": 3
    },
    {
      "id": "httperror-2",
      "text": "`HttpError`",
      "level": 3
    },
    {
      "id": "httperroroptions-2",
      "text": "`HttpErrorOptions`",
      "level": 3
    },
    {
      "id": "httpresponse-2",
      "text": "`HttpResponse`",
      "level": 3
    },
    {
      "id": "httpresponseinit-2",
      "text": "`HttpResponseInit`",
      "level": 3
    },
    {
      "id": "httprouter-2",
      "text": "`HttpRouter`",
      "level": 3
    },
    {
      "id": "internalservererror-2",
      "text": "`InternalServerError`",
      "level": 3
    },
    {
      "id": "isjsonmediatype-3",
      "text": "`isJsonMediaType`",
      "level": 3
    },
    {
      "id": "ismultipartmediatype-3",
      "text": "`isMultipartMediaType`",
      "level": 3
    },
    {
      "id": "istextmediatype-3",
      "text": "`isTextMediaType`",
      "level": 3
    },
    {
      "id": "isurlencodedmediatype-3",
      "text": "`isUrlEncodedMediaType`",
      "level": 3
    },
    {
      "id": "json-2",
      "text": "`json`",
      "level": 3
    },
    {
      "id": "jsonbodyoptions-3",
      "text": "`JsonBodyOptions`",
      "level": 3
    },
    {
      "id": "jsonresponse-2",
      "text": "`jsonResponse`",
      "level": 3
    },
    {
      "id": "methodnotallowederror-2",
      "text": "`MethodNotAllowedError`",
      "level": 3
    },
    {
      "id": "multipartbodyoptions-3",
      "text": "`MultipartBodyOptions`",
      "level": 3
    },
    {
      "id": "multipartdata-3",
      "text": "`MultipartData`",
      "level": 3
    },
    {
      "id": "multipartfile-3",
      "text": "`MultipartFile`",
      "level": 3
    },
    {
      "id": "multipartoptions-3",
      "text": "`MultipartOptions`",
      "level": 3
    },
    {
      "id": "nodehttpapplication",
      "text": "`NodeHttpApplication`",
      "level": 3
    },
    {
      "id": "nodehttpapplicationhttpoptions",
      "text": "`NodeHttpApplicationHttpOptions`",
      "level": 3
    },
    {
      "id": "nodehttpapplicationoptions",
      "text": "`NodeHttpApplicationOptions`",
      "level": 3
    },
    {
      "id": "nodehttperrorhandler",
      "text": "`NodeHttpErrorHandler`",
      "level": 3
    },
    {
      "id": "nodehttphandler",
      "text": "`NodeHttpHandler`",
      "level": 3
    },
    {
      "id": "nodehttprequest",
      "text": "`NodeHttpRequest`",
      "level": 3
    },
    {
      "id": "nodehttpserveradapter",
      "text": "`NodeHttpServerAdapter`",
      "level": 3
    },
    {
      "id": "nodehttpserveroptions",
      "text": "`NodeHttpServerOptions`",
      "level": 3
    },
    {
      "id": "notfounderror-2",
      "text": "`NotFoundError`",
      "level": 3
    },
    {
      "id": "parsebodyoptions-3",
      "text": "`ParseBodyOptions`",
      "level": 3
    },
    {
      "id": "parsedmediatype-3",
      "text": "`ParsedMediaType`",
      "level": 3
    },
    {
      "id": "parsemediatype-3",
      "text": "`parseMediaType`",
      "level": 3
    },
    {
      "id": "parsemultipartbuffer-3",
      "text": "`parseMultipartBuffer`",
      "level": 3
    },
    {
      "id": "parsequerystring-2",
      "text": "`parseQueryString`",
      "level": 3
    },
    {
      "id": "parserequestbody-3",
      "text": "`parseRequestBody`",
      "level": 3
    },
    {
      "id": "payloadtoolargeerror-2",
      "text": "`PayloadTooLargeError`",
      "level": 3
    },
    {
      "id": "problemdetails-2",
      "text": "`ProblemDetails`",
      "level": 3
    },
    {
      "id": "readbodybuffer-3",
      "text": "`readBodyBuffer`",
      "level": 3
    },
    {
      "id": "readjsonbody-3",
      "text": "`readJsonBody`",
      "level": 3
    },
    {
      "id": "readmultipartbody-3",
      "text": "`readMultipartBody`",
      "level": 3
    },
    {
      "id": "readtextbody-3",
      "text": "`readTextBody`",
      "level": 3
    },
    {
      "id": "readurlencodedbody-3",
      "text": "`readUrlEncodedBody`",
      "level": 3
    },
    {
      "id": "redirect-2",
      "text": "`redirect`",
      "level": 3
    },
    {
      "id": "redirectresponse-2",
      "text": "`redirectResponse`",
      "level": 3
    },
    {
      "id": "registercontroller-2",
      "text": "`registerController`",
      "level": 3
    },
    {
      "id": "requesttimeouterror-2",
      "text": "`RequestTimeoutError`",
      "level": 3
    },
    {
      "id": "routecontext-2",
      "text": "`RouteContext`",
      "level": 3
    },
    {
      "id": "routegroupoptions-2",
      "text": "`RouteGroupOptions`",
      "level": 3
    },
    {
      "id": "routehandler-2",
      "text": "`RouteHandler`",
      "level": 3
    },
    {
      "id": "routeinfo-2",
      "text": "`RouteInfo`",
      "level": 3
    },
    {
      "id": "routematch-2",
      "text": "`RouteMatch`",
      "level": 3
    },
    {
      "id": "routemetadata-2",
      "text": "`RouteMetadata`",
      "level": 3
    },
    {
      "id": "routemiddleware-2",
      "text": "`RouteMiddleware`",
      "level": 3
    },
    {
      "id": "routeparameters-2",
      "text": "`RouteParameters`",
      "level": 3
    },
    {
      "id": "routeparametervalue-2",
      "text": "`RouteParameterValue`",
      "level": 3
    },
    {
      "id": "routeregistrationoptions-2",
      "text": "`RouteRegistrationOptions`",
      "level": 3
    },
    {
      "id": "routeregistry-2",
      "text": "`RouteRegistry`",
      "level": 3
    },
    {
      "id": "routeroptions-2",
      "text": "`RouterOptions`",
      "level": 3
    },
    {
      "id": "sanitizefilename-3",
      "text": "`sanitizeFilename`",
      "level": 3
    },
    {
      "id": "serviceunavailableerror-2",
      "text": "`ServiceUnavailableError`",
      "level": 3
    },
    {
      "id": "setcachedbody-3",
      "text": "`setCachedBody`",
      "level": 3
    },
    {
      "id": "text-2",
      "text": "`text`",
      "level": 3
    },
    {
      "id": "textbodyoptions-3",
      "text": "`TextBodyOptions`",
      "level": 3
    },
    {
      "id": "textresponse-2",
      "text": "`textResponse`",
      "level": 3
    },
    {
      "id": "toomanyrequestserror-2",
      "text": "`TooManyRequestsError`",
      "level": 3
    },
    {
      "id": "unauthorizederror-2",
      "text": "`UnauthorizedError`",
      "level": 3
    },
    {
      "id": "unprocessableentityerror-2",
      "text": "`UnprocessableEntityError`",
      "level": 3
    },
    {
      "id": "unsupportedmediatypeerror-2",
      "text": "`UnsupportedMediaTypeError`",
      "level": 3
    },
    {
      "id": "urlencodedbodyoptions-3",
      "text": "`UrlEncodedBodyOptions`",
      "level": 3
    },
    {
      "id": "validatemultipartboundary-3",
      "text": "`validateMultipartBoundary`",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "AST Exports",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/http`",
            "92",
            "Implemented",
            "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers."
          ],
          [
            "`@rovixjs-internal/router`",
            "69",
            "Implemented",
            "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers."
          ],
          [
            "`@rovixjs-internal/node`",
            "104",
            "Implemented",
            "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/http`",
      "text": "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`BadRequestError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`bodyParser`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`BodyParserOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`BodyReaderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`ComposedMiddleware`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`composeMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`ConflictError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`createBodyParserMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`createHttpErrorHandler`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`CreateHttpErrorHandlerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_BODY_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_FIELDS`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_FIELDS_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_FILE_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_FILES`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`DEFAULT_MAX_MULTIPART_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`defaultHttpServerConfiguration`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`empty`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`emptyResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`ErrorLogEvent`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`ForbiddenError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`getCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`getStatusTitle`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`html`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`htmlResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`HttpAdapterError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpErrorHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpErrorOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpMiddleware`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpRequest`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpRequestHeaderValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpResponse`",
            "`const`",
            "Exported const from `@rovixjs-internal/http`."
          ],
          [
            "`HttpResponseError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpResponseHeaderValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpResponseInit`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerAdapter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerAddress`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerConfiguration`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerConfigurationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerConfigurationInput`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerShutdownError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerStartupError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerState`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`HttpServerStateError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`InternalServerError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`isJsonMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`isMultipartMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`isTextMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`isUrlEncodedMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`json`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`JsonBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`jsonResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`MethodNotAllowedError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`MiddlewareContinuationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`MiddlewareContinuationFailure`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`MiddlewareNext`",
            "`type`",
            "Exported type from `@rovixjs-internal/http`."
          ],
          [
            "`MultipartBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`MultipartData`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`MultipartFile`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`MultipartOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`NotFoundError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`ParseBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`ParsedMediaType`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`parseMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`parseMultipartBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`parseQueryString`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`parseRequestBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`PayloadTooLargeError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`ProblemDetails`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`readBodyBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`readJsonBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`readMultipartBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`readTextBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`readUrlEncodedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`redirect`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`redirectResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`RequestTimeoutError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`resolveHttpServerConfiguration`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`sanitizeFilename`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`ServiceUnavailableError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`setCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`text`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`TextBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`textResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ],
          [
            "`TooManyRequestsError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`UnauthorizedError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`UnprocessableEntityError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`UnsupportedMediaTypeError`",
            "`class`",
            "Exported class from `@rovixjs-internal/http`."
          ],
          [
            "`UrlEncodedBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/http`."
          ],
          [
            "`validateMultipartBoundary`",
            "`function`",
            "Exported function from `@rovixjs-internal/http`."
          ]
        ]
      }
    },
    {
      "title": "`BadRequestError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-1",
        "language": "typescript",
        "filename": "api-http-router-1.ts",
        "content": "export declare class BadRequestError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`bodyParser`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-2",
        "language": "typescript",
        "filename": "api-http-router-2.ts",
        "content": "export declare const bodyParser: typeof createBodyParserMiddleware;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`BodyParserOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-3",
        "language": "typescript",
        "filename": "api-http-router-3.ts",
        "content": "export interface BodyParserOptions extends ParseBodyOptions {\n    readonly limit?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`limit`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`BodyReaderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-4",
        "language": "typescript",
        "filename": "api-http-router-4.ts",
        "content": "export interface BodyReaderOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ComposedMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-5",
        "language": "typescript",
        "filename": "api-http-router-5.ts",
        "content": "export type ComposedMiddleware<TContext, TResult = HttpResponse> = (context: TContext) => Promise<TResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`composeMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-6",
        "language": "typescript",
        "filename": "api-http-router-6.ts",
        "content": "export declare function composeMiddleware<TContext, TResult = HttpResponse>(middleware: readonly HttpMiddleware<TContext, TResult>[], terminal: (context: TContext) => Promise<TResult> | TResult): ComposedMiddleware<TContext, TResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`middleware`",
            "Required",
            "`readonly HttpMiddleware<TContext, TResult>[]`"
          ],
          [
            "`terminal`",
            "Required",
            "`(context: TContext) => Promise<TResult> | TResult`"
          ]
        ]
      }
    },
    {
      "title": "`ConflictError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-7",
        "language": "typescript",
        "filename": "api-http-router-7.ts",
        "content": "export declare class ConflictError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`createBodyParserMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-8",
        "language": "typescript",
        "filename": "api-http-router-8.ts",
        "content": "export declare function createBodyParserMiddleware<TContext extends {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n} = {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n}>(options?: BodyParserOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`BodyParserOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createHttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-9",
        "language": "typescript",
        "filename": "api-http-router-9.ts",
        "content": "export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CreateHttpErrorHandlerOptions`"
          ]
        ]
      }
    },
    {
      "title": "`CreateHttpErrorHandlerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-10",
        "language": "typescript",
        "filename": "api-http-router-10.ts",
        "content": "export interface CreateHttpErrorHandlerOptions {\n    readonly correlationIdHeader?: string | undefined;\n    readonly defaultErrorMessage?: string | undefined;\n    readonly defaultHeaders?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly environment?: \"development\" | \"production\" | \"test\" | undefined;\n    readonly logger?: ((event: ErrorLogEvent) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`correlationIdHeader`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`defaultErrorMessage`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`defaultHeaders`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`"
          ],
          [
            "`environment`",
            "Optional",
            "`\"development\" | \"production\" | \"test\" | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`((event: ErrorLogEvent) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DEFAULT_MAX_BODY_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-11",
        "language": "typescript",
        "filename": "api-http-router-11.ts",
        "content": "export declare const DEFAULT_MAX_BODY_BYTES = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-12",
        "language": "typescript",
        "filename": "api-http-router-12.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS = 1000;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-13",
        "language": "typescript",
        "filename": "api-http-router-13.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILE_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-14",
        "language": "typescript",
        "filename": "api-http-router-14.ts",
        "content": "export declare const DEFAULT_MAX_FILE_SIZE = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-15",
        "language": "typescript",
        "filename": "api-http-router-15.ts",
        "content": "export declare const DEFAULT_MAX_FILES = 10;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-16",
        "language": "typescript",
        "filename": "api-http-router-16.ts",
        "content": "export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`defaultHttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-17",
        "language": "typescript",
        "filename": "api-http-router-17.ts",
        "content": "export declare const defaultHttpServerConfiguration: HttpServerConfiguration;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`empty`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-18",
        "language": "typescript",
        "filename": "api-http-router-18.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`emptyResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-19",
        "language": "typescript",
        "filename": "api-http-router-19.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`ErrorLogEvent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-20",
        "language": "typescript",
        "filename": "api-http-router-20.ts",
        "content": "export interface ErrorLogEvent {\n    readonly correlationId: string;\n    readonly error: unknown;\n    readonly level: \"error\" | \"warn\";\n    readonly message: string;\n    readonly request: HttpRequest;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`correlationId`",
            "Required",
            "`string`"
          ],
          [
            "`error`",
            "Required",
            "`unknown`"
          ],
          [
            "`level`",
            "Required",
            "`\"error\" | \"warn\"`"
          ],
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ]
        ]
      }
    },
    {
      "title": "`ForbiddenError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-21",
        "language": "typescript",
        "filename": "api-http-router-21.ts",
        "content": "export declare class ForbiddenError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-22",
        "language": "typescript",
        "filename": "api-http-router-22.ts",
        "content": "export declare function getCachedBody(request: HttpRequest): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ]
        ]
      }
    },
    {
      "title": "`getStatusTitle`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-23",
        "language": "typescript",
        "filename": "api-http-router-23.ts",
        "content": "export declare function getStatusTitle(statusCode: number): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`statusCode`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`html`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-24",
        "language": "typescript",
        "filename": "api-http-router-24.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`htmlResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-25",
        "language": "typescript",
        "filename": "api-http-router-25.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpAdapterError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-26",
        "language": "typescript",
        "filename": "api-http-router-26.ts",
        "content": "export declare class HttpAdapterError extends Error {\n    readonly code: string;\n    constructor(code: string, message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-27",
        "language": "typescript",
        "filename": "api-http-router-27.ts",
        "content": "export declare class HttpError extends Error {\n    readonly code: string;\n    readonly expose: boolean;\n    headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly statusCode: number;\n    readonly title: string;\n    constructor(statusCode: number, message?: string, options?: HttpErrorOptions);\n    withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-28",
        "language": "typescript",
        "filename": "api-http-router-28.ts",
        "content": "export type HttpErrorHandler<TRequest extends HttpRequest = HttpRequest> = (cause: unknown, request: TRequest) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpErrorOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-29",
        "language": "typescript",
        "filename": "api-http-router-29.ts",
        "content": "export interface HttpErrorOptions {\n    readonly cause?: unknown;\n    readonly code?: string | undefined;\n    readonly expose?: boolean | undefined;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly title?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ],
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`expose`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`"
          ],
          [
            "`title`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`HttpHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-30",
        "language": "typescript",
        "filename": "api-http-router-30.ts",
        "content": "export type HttpHandler<TRequest extends HttpRequest = HttpRequest> = (request: TRequest) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-31",
        "language": "typescript",
        "filename": "api-http-router-31.ts",
        "content": "export type HttpMiddleware<TContext, TResult = HttpResponse> = (context: TContext, next: MiddlewareNext<TResult>) => Promise<TResult> | TResult;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpRequest`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-32",
        "language": "typescript",
        "filename": "api-http-router-32.ts",
        "content": "export interface HttpRequest {\n    readonly body: AsyncIterable<Uint8Array>;\n    readonly headers: Readonly<Record<string, HttpRequestHeaderValue>>;\n    readonly method: string;\n    readonly signal: AbortSignal;\n    readonly url: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`body`",
            "Required",
            "`AsyncIterable<Uint8Array>`"
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, HttpRequestHeaderValue>>`"
          ],
          [
            "`method`",
            "Required",
            "`string`"
          ],
          [
            "`signal`",
            "Required",
            "`AbortSignal`"
          ],
          [
            "`url`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`HttpRequestHeaderValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-33",
        "language": "typescript",
        "filename": "api-http-router-33.ts",
        "content": "export type HttpRequestHeaderValue = string | readonly string[] | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-34",
        "language": "typescript",
        "filename": "api-http-router-34.ts",
        "content": "export interface HttpResponse {\n    readonly body?: string | Uint8Array;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>>;\n    readonly statusCode: number;\n}\nexport declare const HttpResponse: Readonly<{\n    empty: typeof emptyResponse;\n    html: typeof htmlResponse;\n    json: typeof jsonResponse;\n    redirect: typeof redirectResponse;\n    text: typeof textResponse;\n}>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpResponseError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-35",
        "language": "typescript",
        "filename": "api-http-router-35.ts",
        "content": "export declare class HttpResponseError extends HttpAdapterError {\n    constructor(message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpResponseHeaderValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-36",
        "language": "typescript",
        "filename": "api-http-router-36.ts",
        "content": "export type HttpResponseHeaderValue = number | string | readonly string[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpResponseInit`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-37",
        "language": "typescript",
        "filename": "api-http-router-37.ts",
        "content": "export interface HttpResponseInit {\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;\n    readonly statusCode?: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>`"
          ],
          [
            "`statusCode`",
            "Optional",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpServerAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-38",
        "language": "typescript",
        "filename": "api-http-router-38.ts",
        "content": "export interface HttpServerAdapter {\n    readonly address: HttpServerAddress | undefined;\n    readonly configuration: HttpServerConfiguration;\n    readonly state: HttpServerState;\n    close(signal?: AbortSignal): Promise<void>;\n    listen(): Promise<HttpServerAddress>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`address`",
            "Required",
            "`HttpServerAddress | undefined`"
          ],
          [
            "`configuration`",
            "Required",
            "`HttpServerConfiguration`"
          ],
          [
            "`state`",
            "Required",
            "`HttpServerState`"
          ],
          [
            "`close`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`listen`",
            "Required",
            "`Promise<HttpServerAddress>`"
          ]
        ]
      }
    },
    {
      "title": "`HttpServerAddress`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-39",
        "language": "typescript",
        "filename": "api-http-router-39.ts",
        "content": "export interface HttpServerAddress {\n    readonly family: string;\n    readonly host: string;\n    readonly port: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`family`",
            "Required",
            "`string`"
          ],
          [
            "`host`",
            "Required",
            "`string`"
          ],
          [
            "`port`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-40",
        "language": "typescript",
        "filename": "api-http-router-40.ts",
        "content": "export interface HttpServerConfiguration {\n    readonly host: string;\n    readonly port: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`host`",
            "Required",
            "`string`"
          ],
          [
            "`port`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpServerConfigurationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-41",
        "language": "typescript",
        "filename": "api-http-router-41.ts",
        "content": "export declare class HttpServerConfigurationError extends HttpAdapterError {\n    constructor(option: \"host\" | \"port\", message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpServerConfigurationInput`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-42",
        "language": "typescript",
        "filename": "api-http-router-42.ts",
        "content": "export interface HttpServerConfigurationInput {\n    readonly host?: string;\n    readonly port?: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`host`",
            "Optional",
            "`string`"
          ],
          [
            "`port`",
            "Optional",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpServerShutdownError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-43",
        "language": "typescript",
        "filename": "api-http-router-43.ts",
        "content": "export declare class HttpServerShutdownError extends HttpAdapterError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpServerStartupError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-44",
        "language": "typescript",
        "filename": "api-http-router-44.ts",
        "content": "export declare class HttpServerStartupError extends HttpAdapterError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpServerState`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-45",
        "language": "typescript",
        "filename": "api-http-router-45.ts",
        "content": "export type HttpServerState = \"idle\" | \"starting\" | \"listening\" | \"closing\" | \"closed\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpServerStateError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-46",
        "language": "typescript",
        "filename": "api-http-router-46.ts",
        "content": "export declare class HttpServerStateError extends HttpAdapterError {\n    constructor(operation: string, state: HttpServerState);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`InternalServerError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-47",
        "language": "typescript",
        "filename": "api-http-router-47.ts",
        "content": "export declare class InternalServerError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`isJsonMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-48",
        "language": "typescript",
        "filename": "api-http-router-48.ts",
        "content": "export declare function isJsonMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isMultipartMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-49",
        "language": "typescript",
        "filename": "api-http-router-49.ts",
        "content": "export declare function isMultipartMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isTextMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-50",
        "language": "typescript",
        "filename": "api-http-router-50.ts",
        "content": "export declare function isTextMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isUrlEncodedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-51",
        "language": "typescript",
        "filename": "api-http-router-51.ts",
        "content": "export declare function isUrlEncodedMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`json`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-52",
        "language": "typescript",
        "filename": "api-http-router-52.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`JsonBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-53",
        "language": "typescript",
        "filename": "api-http-router-53.ts",
        "content": "export interface JsonBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly strictMediaType?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`strictMediaType`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`jsonResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-54",
        "language": "typescript",
        "filename": "api-http-router-54.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`MethodNotAllowedError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-55",
        "language": "typescript",
        "filename": "api-http-router-55.ts",
        "content": "export declare class MethodNotAllowedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MiddlewareContinuationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-56",
        "language": "typescript",
        "filename": "api-http-router-56.ts",
        "content": "export declare class MiddlewareContinuationError extends Error {\n    readonly code: string;\n    readonly failure: MiddlewareContinuationFailure;\n    constructor(failure: MiddlewareContinuationFailure);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MiddlewareContinuationFailure`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-57",
        "language": "typescript",
        "filename": "api-http-router-57.ts",
        "content": "export type MiddlewareContinuationFailure = \"inactive\" | \"repeated\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MiddlewareNext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-58",
        "language": "typescript",
        "filename": "api-http-router-58.ts",
        "content": "export type MiddlewareNext<TResult> = () => Promise<TResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MultipartBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-59",
        "language": "typescript",
        "filename": "api-http-router-59.ts",
        "content": "export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MultipartData`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-60",
        "language": "typescript",
        "filename": "api-http-router-60.ts",
        "content": "export interface MultipartData {\n    readonly fields: Readonly<Record<string, string | readonly string[]>>;\n    readonly files: readonly MultipartFile[];\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`fields`",
            "Required",
            "`Readonly<Record<string, string | readonly string[]>>`"
          ],
          [
            "`files`",
            "Required",
            "`readonly MultipartFile[]`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartFile`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-61",
        "language": "typescript",
        "filename": "api-http-router-61.ts",
        "content": "export interface MultipartFile {\n    readonly contentType: string;\n    readonly data: Buffer;\n    readonly filename: string;\n    readonly headers: Readonly<Record<string, string>>;\n    readonly name: string;\n    readonly size: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`contentType`",
            "Required",
            "`string`"
          ],
          [
            "`data`",
            "Required",
            "`Buffer`"
          ],
          [
            "`filename`",
            "Required",
            "`string`"
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`size`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-62",
        "language": "typescript",
        "filename": "api-http-router-62.ts",
        "content": "export interface MultipartOptions {\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n    readonly maxTotalBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxTotalBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`NotFoundError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-63",
        "language": "typescript",
        "filename": "api-http-router-63.ts",
        "content": "export declare class NotFoundError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ParseBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-64",
        "language": "typescript",
        "filename": "api-http-router-64.ts",
        "content": "export interface ParseBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly allowMissingContentType?: boolean | undefined;\n    readonly defaultEncoding?: BufferEncoding | undefined;\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`allowMissingContentType`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`defaultEncoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ],
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ParsedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-65",
        "language": "typescript",
        "filename": "api-http-router-65.ts",
        "content": "export interface ParsedMediaType {\n    readonly essence: string;\n    readonly parameters: Readonly<Record<string, string>>;\n    readonly type: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ],
          [
            "`parameters`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`type`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`parseMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-66",
        "language": "typescript",
        "filename": "api-http-router-66.ts",
        "content": "export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`headerValue`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`parseMultipartBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-67",
        "language": "typescript",
        "filename": "api-http-router-67.ts",
        "content": "export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`buffer`",
            "Required",
            "`Buffer`"
          ],
          [
            "`boundary`",
            "Required",
            "`string`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartOptions`"
          ]
        ]
      }
    },
    {
      "title": "`parseQueryString`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-68",
        "language": "typescript",
        "filename": "api-http-router-68.ts",
        "content": "export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`queryString`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`parseRequestBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-69",
        "language": "typescript",
        "filename": "api-http-router-69.ts",
        "content": "export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ParseBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`PayloadTooLargeError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-70",
        "language": "typescript",
        "filename": "api-http-router-70.ts",
        "content": "export declare class PayloadTooLargeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProblemDetails`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-71",
        "language": "typescript",
        "filename": "api-http-router-71.ts",
        "content": "export interface ProblemDetails {\n    readonly code?: string | undefined;\n    readonly correlationId?: string | undefined;\n    readonly detail?: string | undefined;\n    readonly diagnostics?: Readonly<Record<string, unknown>> | undefined;\n    readonly instance?: string | undefined;\n    readonly invalidParams?: readonly unknown[] | undefined;\n    readonly stack?: string | undefined;\n    readonly status: number;\n    readonly title: string;\n    readonly type: string;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`correlationId`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`detail`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`diagnostics`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ],
          [
            "`instance`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`invalidParams`",
            "Optional",
            "`readonly unknown[] | undefined`"
          ],
          [
            "`stack`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`status`",
            "Required",
            "`number`"
          ],
          [
            "`title`",
            "Required",
            "`string`"
          ],
          [
            "`type`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`readBodyBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-72",
        "language": "typescript",
        "filename": "api-http-router-72.ts",
        "content": "export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`BodyReaderOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-73",
        "language": "typescript",
        "filename": "api-http-router-73.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`JsonBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readMultipartBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-74",
        "language": "typescript",
        "filename": "api-http-router-74.ts",
        "content": "export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-75",
        "language": "typescript",
        "filename": "api-http-router-75.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`TextBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readUrlEncodedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-76",
        "language": "typescript",
        "filename": "api-http-router-76.ts",
        "content": "export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`UrlEncodedBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`redirect`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-77",
        "language": "typescript",
        "filename": "api-http-router-77.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`redirectResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-78",
        "language": "typescript",
        "filename": "api-http-router-78.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`RequestTimeoutError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-79",
        "language": "typescript",
        "filename": "api-http-router-79.ts",
        "content": "export declare class RequestTimeoutError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`resolveHttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-80",
        "language": "typescript",
        "filename": "api-http-router-80.ts",
        "content": "export declare function resolveHttpServerConfiguration(input?: HttpServerConfigurationInput): HttpServerConfiguration;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`input`",
            "Optional",
            "`HttpServerConfigurationInput`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeFilename`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-81",
        "language": "typescript",
        "filename": "api-http-router-81.ts",
        "content": "export declare function sanitizeFilename(filename: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`filename`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`ServiceUnavailableError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-82",
        "language": "typescript",
        "filename": "api-http-router-82.ts",
        "content": "export declare class ServiceUnavailableError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`setCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-83",
        "language": "typescript",
        "filename": "api-http-router-83.ts",
        "content": "export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`body`",
            "Required",
            "`unknown`"
          ],
          [
            "`type`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`text`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-84",
        "language": "typescript",
        "filename": "api-http-router-84.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`TextBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-85",
        "language": "typescript",
        "filename": "api-http-router-85.ts",
        "content": "export interface TextBodyOptions extends BodyReaderOptions {\n    readonly encoding?: BufferEncoding | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`encoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`textResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-86",
        "language": "typescript",
        "filename": "api-http-router-86.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`TooManyRequestsError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-87",
        "language": "typescript",
        "filename": "api-http-router-87.ts",
        "content": "export declare class TooManyRequestsError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnauthorizedError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-88",
        "language": "typescript",
        "filename": "api-http-router-88.ts",
        "content": "export declare class UnauthorizedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnprocessableEntityError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-89",
        "language": "typescript",
        "filename": "api-http-router-89.ts",
        "content": "export declare class UnprocessableEntityError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnsupportedMediaTypeError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-90",
        "language": "typescript",
        "filename": "api-http-router-90.ts",
        "content": "export declare class UnsupportedMediaTypeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UrlEncodedBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-91",
        "language": "typescript",
        "filename": "api-http-router-91.ts",
        "content": "export interface UrlEncodedBodyOptions extends BodyReaderOptions {\n    readonly maxKeys?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxKeys`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`validateMultipartBoundary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-92",
        "language": "typescript",
        "filename": "api-http-router-92.ts",
        "content": "export declare function validateMultipartBoundary(boundary: string | undefined): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`boundary`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/router`",
      "text": "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`bodyParser`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`BodyParserOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`BodyReaderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`ClassConstructor`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`CONTROLLER_DEFINITION_BRAND`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`ControllerActionDefinition`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`ControllerActionMap`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`ControllerActionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`ControllerDefinition`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`ControllerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`createBodyParserMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`createRouter`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_BODY_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_FIELDS`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_FIELDS_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_FILE_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_FILES`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DEFAULT_MAX_MULTIPART_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`DefaultHandlerContext`",
            "`class`",
            "Exported class from `@rovixjs-internal/router`."
          ],
          [
            "`defineController`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`ExtractParamNames`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`ExtractRouteParams`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`getCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`HandlerContext`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`HttpRouter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`isJsonMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`isMultipartMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`isTextMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`isUrlEncodedMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`JsonBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`MultipartBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`MultipartData`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`MultipartFile`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`MultipartOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`ParseBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`ParsedMediaType`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`parseMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`parseMultipartBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`parseRequestBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`readBodyBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`readJsonBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`readMultipartBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`readTextBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`readUrlEncodedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`registerController`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`RouteConflictError`",
            "`class`",
            "Exported class from `@rovixjs-internal/router`."
          ],
          [
            "`RouteContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteDefinitionError`",
            "`class`",
            "Exported class from `@rovixjs-internal/router`."
          ],
          [
            "`RouteGroupOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`RouteInfo`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteMatch`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteMetadata`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteMethodNotAllowedHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`RouteMiddleware`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`RouteParameters`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`RouteParameterValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`RouteRegistrationOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteRegistry`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`RouteRequestTargetError`",
            "`class`",
            "Exported class from `@rovixjs-internal/router`."
          ],
          [
            "`RouterError`",
            "`class`",
            "Exported class from `@rovixjs-internal/router`."
          ],
          [
            "`RouterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`sanitizeFilename`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`setCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ],
          [
            "`STANDARD_HTTP_METHODS`",
            "`const`",
            "Exported const from `@rovixjs-internal/router`."
          ],
          [
            "`StandardHttpMethod`",
            "`type`",
            "Exported type from `@rovixjs-internal/router`."
          ],
          [
            "`TextBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`UrlEncodedBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/router`."
          ],
          [
            "`validateMultipartBoundary`",
            "`function`",
            "Exported function from `@rovixjs-internal/router`."
          ]
        ]
      }
    },
    {
      "title": "`bodyParser`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-93",
        "language": "typescript",
        "filename": "api-http-router-93.ts",
        "content": "export declare const bodyParser: typeof createBodyParserMiddleware;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`BodyParserOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-94",
        "language": "typescript",
        "filename": "api-http-router-94.ts",
        "content": "export interface BodyParserOptions extends ParseBodyOptions {\n    readonly limit?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`limit`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`BodyReaderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-95",
        "language": "typescript",
        "filename": "api-http-router-95.ts",
        "content": "export interface BodyReaderOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ClassConstructor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-96",
        "language": "typescript",
        "filename": "api-http-router-96.ts",
        "content": "export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`CONTROLLER_DEFINITION_BRAND`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-97",
        "language": "typescript",
        "filename": "api-http-router-97.ts",
        "content": "export declare const CONTROLLER_DEFINITION_BRAND: unique symbol;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-98",
        "language": "typescript",
        "filename": "api-http-router-98.ts",
        "content": "export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionMap`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-99",
        "language": "typescript",
        "filename": "api-http-router-99.ts",
        "content": "export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-100",
        "language": "typescript",
        "filename": "api-http-router-100.ts",
        "content": "export interface ControllerActionOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly action?: string | undefined;\n    readonly handler?: RouteHandler<TRequest> | undefined;\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`action`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`handler`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`"
          ],
          [
            "`id`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ControllerDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-101",
        "language": "typescript",
        "filename": "api-http-router-101.ts",
        "content": "export interface ControllerDefinition<TRequest extends HttpRequest = HttpRequest> {\n    readonly [CONTROLLER_DEFINITION_BRAND]?: true | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    register(routes: RouteRegistry<TRequest>, container?: unknown): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`[CONTROLLER_DEFINITION_BRAND]`",
            "Optional",
            "`true | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`register`",
            "Required",
            "`void`"
          ]
        ]
      }
    },
    {
      "title": "`ControllerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-102",
        "language": "typescript",
        "filename": "api-http-router-102.ts",
        "content": "export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly container?: unknown;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Optional",
            "`unknown`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`routes`",
            "Optional",
            "`ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`createBodyParserMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-103",
        "language": "typescript",
        "filename": "api-http-router-103.ts",
        "content": "export declare function createBodyParserMiddleware<TContext extends {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n} = {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n}>(options?: BodyParserOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`BodyParserOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createRouter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-104",
        "language": "typescript",
        "filename": "api-http-router-104.ts",
        "content": "export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`configure`",
            "Required",
            "`RouteConfigure<TRequest>`"
          ],
          [
            "`options`",
            "Optional",
            "`RouterOptions<TRequest>`"
          ]
        ]
      }
    },
    {
      "title": "`DEFAULT_MAX_BODY_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-105",
        "language": "typescript",
        "filename": "api-http-router-105.ts",
        "content": "export declare const DEFAULT_MAX_BODY_BYTES = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-106",
        "language": "typescript",
        "filename": "api-http-router-106.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS = 1000;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-107",
        "language": "typescript",
        "filename": "api-http-router-107.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILE_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-108",
        "language": "typescript",
        "filename": "api-http-router-108.ts",
        "content": "export declare const DEFAULT_MAX_FILE_SIZE = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-109",
        "language": "typescript",
        "filename": "api-http-router-109.ts",
        "content": "export declare const DEFAULT_MAX_FILES = 10;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-110",
        "language": "typescript",
        "filename": "api-http-router-110.ts",
        "content": "export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DefaultHandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-111",
        "language": "typescript",
        "filename": "api-http-router-111.ts",
        "content": "export declare class DefaultHandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> implements HandlerContext<TRequest, TParams> {\n    #private;\n    readonly allowedMethods?: readonly string[] | undefined;\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly queryString: string;\n    readonly request: TRequest;\n    readonly route?: RouteInfo | undefined;\n    constructor(request: TRequest, pathname: string, queryString: string, params: TParams, route?: RouteInfo, allowedMethods?: readonly string[], extra?: {\n        container?: unknown;\n        logger?: unknown;\n    });\n    get method(): string;\n    get url(): string;\n    get headers(): TRequest[\"headers\"];\n    get signal(): AbortSignal;\n    get raw(): unknown;\n    get metadata(): RouteMetadata;\n    get query(): Readonly<Record<string, string | readonly string[]>>;\n    get state(): Record<string, unknown>;\n    get logger(): unknown;\n    get trace(): unknown;\n    get span(): unknown;\n    get metrics(): unknown;\n    get container(): unknown;\n    getQuery(name: string): string | undefined;\n    getQueryAll(name: string): readonly string[];\n    getParam<K extends keyof TParams>(name: K): TParams[K];\n    getParam(name: string): string | undefined;\n    getHeader(name: string): string | undefined;\n    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;\n    text(data: string, init?: HttpResponseInit | number): HttpResponse;\n    // ... additional members declared in .d.ts\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`defineController`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-112",
        "language": "typescript",
        "filename": "api-http-router-112.ts",
        "content": "export declare function defineController<TRequest extends HttpRequest = HttpRequest>(definition: {\n    readonly controller?: ClassConstructor | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void);\n} | ((routes: RouteRegistry<TRequest>) => void)): ControllerDefinition<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`{     readonly controller?: ClassConstructor | undefined;     readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;     readonly name?: string | undefined;     readonly prefix?: string | undefined;     readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void); } | ((routes: RouteRegistry<TRequest>) => void)`"
          ]
        ]
      }
    },
    {
      "title": "`ExtractParamNames`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-113",
        "language": "typescript",
        "filename": "api-http-router-113.ts",
        "content": "export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ExtractRouteParams`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-114",
        "language": "typescript",
        "filename": "api-http-router-114.ts",
        "content": "export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{\n    [K in ExtractParamNames<TPath>]: RouteParameterValue;\n} & Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-115",
        "language": "typescript",
        "filename": "api-http-router-115.ts",
        "content": "export declare function getCachedBody(request: HttpRequest): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ]
        ]
      }
    },
    {
      "title": "`HandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-116",
        "language": "typescript",
        "filename": "api-http-router-116.ts",
        "content": "export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpRouter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-117",
        "language": "typescript",
        "filename": "api-http-router-117.ts",
        "content": "export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {\n    readonly findAllowedMethods: (url: string) => readonly string[];\n    readonly handle: HttpHandler<TRequest>;\n    readonly routes: readonly RouteInfo[];\n    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`findAllowedMethods`",
            "Required",
            "`(url: string) => readonly string[]`"
          ],
          [
            "`handle`",
            "Required",
            "`HttpHandler<TRequest>`"
          ],
          [
            "`routes`",
            "Required",
            "`readonly RouteInfo[]`"
          ],
          [
            "`match`",
            "Required",
            "`RouteMatch<TParams> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`isJsonMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-118",
        "language": "typescript",
        "filename": "api-http-router-118.ts",
        "content": "export declare function isJsonMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isMultipartMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-119",
        "language": "typescript",
        "filename": "api-http-router-119.ts",
        "content": "export declare function isMultipartMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isTextMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-120",
        "language": "typescript",
        "filename": "api-http-router-120.ts",
        "content": "export declare function isTextMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isUrlEncodedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-121",
        "language": "typescript",
        "filename": "api-http-router-121.ts",
        "content": "export declare function isUrlEncodedMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`JsonBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-122",
        "language": "typescript",
        "filename": "api-http-router-122.ts",
        "content": "export interface JsonBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly strictMediaType?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`strictMediaType`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-123",
        "language": "typescript",
        "filename": "api-http-router-123.ts",
        "content": "export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MultipartData`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-124",
        "language": "typescript",
        "filename": "api-http-router-124.ts",
        "content": "export interface MultipartData {\n    readonly fields: Readonly<Record<string, string | readonly string[]>>;\n    readonly files: readonly MultipartFile[];\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`fields`",
            "Required",
            "`Readonly<Record<string, string | readonly string[]>>`"
          ],
          [
            "`files`",
            "Required",
            "`readonly MultipartFile[]`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartFile`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-125",
        "language": "typescript",
        "filename": "api-http-router-125.ts",
        "content": "export interface MultipartFile {\n    readonly contentType: string;\n    readonly data: Buffer;\n    readonly filename: string;\n    readonly headers: Readonly<Record<string, string>>;\n    readonly name: string;\n    readonly size: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`contentType`",
            "Required",
            "`string`"
          ],
          [
            "`data`",
            "Required",
            "`Buffer`"
          ],
          [
            "`filename`",
            "Required",
            "`string`"
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`size`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-126",
        "language": "typescript",
        "filename": "api-http-router-126.ts",
        "content": "export interface MultipartOptions {\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n    readonly maxTotalBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxTotalBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ParseBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-127",
        "language": "typescript",
        "filename": "api-http-router-127.ts",
        "content": "export interface ParseBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly allowMissingContentType?: boolean | undefined;\n    readonly defaultEncoding?: BufferEncoding | undefined;\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`allowMissingContentType`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`defaultEncoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ],
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ParsedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-128",
        "language": "typescript",
        "filename": "api-http-router-128.ts",
        "content": "export interface ParsedMediaType {\n    readonly essence: string;\n    readonly parameters: Readonly<Record<string, string>>;\n    readonly type: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ],
          [
            "`parameters`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`type`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`parseMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-129",
        "language": "typescript",
        "filename": "api-http-router-129.ts",
        "content": "export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`headerValue`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`parseMultipartBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-130",
        "language": "typescript",
        "filename": "api-http-router-130.ts",
        "content": "export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`buffer`",
            "Required",
            "`Buffer`"
          ],
          [
            "`boundary`",
            "Required",
            "`string`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartOptions`"
          ]
        ]
      }
    },
    {
      "title": "`parseRequestBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-131",
        "language": "typescript",
        "filename": "api-http-router-131.ts",
        "content": "export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ParseBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readBodyBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-132",
        "language": "typescript",
        "filename": "api-http-router-132.ts",
        "content": "export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`BodyReaderOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-133",
        "language": "typescript",
        "filename": "api-http-router-133.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`JsonBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readMultipartBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-134",
        "language": "typescript",
        "filename": "api-http-router-134.ts",
        "content": "export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-135",
        "language": "typescript",
        "filename": "api-http-router-135.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`TextBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readUrlEncodedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-136",
        "language": "typescript",
        "filename": "api-http-router-136.ts",
        "content": "export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`UrlEncodedBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`registerController`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-137",
        "language": "typescript",
        "filename": "api-http-router-137.ts",
        "content": "export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`routes`",
            "Required",
            "`RouteRegistry<TRequest>`"
          ],
          [
            "`controller`",
            "Required",
            "`ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void)`"
          ],
          [
            "`options`",
            "Optional",
            "`ControllerOptions<TRequest>`"
          ]
        ]
      }
    },
    {
      "title": "`RouteConflictError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-138",
        "language": "typescript",
        "filename": "api-http-router-138.ts",
        "content": "export declare class RouteConflictError extends RouterError {\n    readonly conflictingRouteId: string;\n    readonly method: string;\n    readonly routeId: string;\n    constructor(method: string, routeId: string, conflictingRouteId: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-139",
        "language": "typescript",
        "filename": "api-http-router-139.ts",
        "content": "export interface RouteContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly allowedMethods?: readonly string[] | undefined;\n    body?: unknown;\n    readonly container?: unknown;\n    readonly headers: TRequest[\"headers\"];\n    readonly logger?: unknown;\n    readonly metadata: RouteMetadata;\n    readonly method: string;\n    readonly metrics?: unknown;\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly query: Readonly<Record<string, string | readonly string[]>>;\n    readonly queryString: string;\n    readonly raw?: unknown;\n    readonly request: TRequest;\n    readonly route?: RouteInfo | undefined;\n    readonly signal: AbortSignal;\n    readonly span?: unknown;\n    readonly state: Record<string, unknown>;\n    readonly trace?: unknown;\n    readonly url: string;\n    empty(init?: HttpResponseInit | number): HttpResponse;\n    getHeader(name: string): string | undefined;\n    getParam<K extends keyof TParams>(name: K): TParams[K];\n    getParam(name: string): string | undefined;\n    getQuery(name: string): string | undefined;\n    getQueryAll(name: string): readonly string[];\n    html(data: string, init?: HttpResponseInit | number): HttpResponse;\n    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;\n    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;\n    readBody(options?: BodyReaderOptions): Promise<Buffer>;\n    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;\n    // ... additional members declared in .d.ts\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteDefinitionError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-140",
        "language": "typescript",
        "filename": "api-http-router-140.ts",
        "content": "export declare class RouteDefinitionError extends RouterError {\n    constructor(message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteGroupOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-141",
        "language": "typescript",
        "filename": "api-http-router-141.ts",
        "content": "export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RouteHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-142",
        "language": "typescript",
        "filename": "api-http-router-142.ts",
        "content": "export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteInfo`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-143",
        "language": "typescript",
        "filename": "api-http-router-143.ts",
        "content": "export interface RouteInfo {\n    readonly id: string;\n    readonly metadata: RouteMetadata;\n    readonly methods: readonly string[];\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`id`",
            "Required",
            "`string`"
          ],
          [
            "`metadata`",
            "Required",
            "`RouteMetadata`"
          ],
          [
            "`methods`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`path`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`RouteMatch`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-144",
        "language": "typescript",
        "filename": "api-http-router-144.ts",
        "content": "export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly queryString: string;\n    readonly route: RouteInfo;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`params`",
            "Required",
            "`TParams`"
          ],
          [
            "`pathname`",
            "Required",
            "`string`"
          ],
          [
            "`queryString`",
            "Required",
            "`string`"
          ],
          [
            "`route`",
            "Required",
            "`RouteInfo`"
          ]
        ]
      }
    },
    {
      "title": "`RouteMetadata`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-145",
        "language": "typescript",
        "filename": "api-http-router-145.ts",
        "content": "export interface RouteMetadata {\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteMethodNotAllowedHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-146",
        "language": "typescript",
        "filename": "api-http-router-146.ts",
        "content": "export type RouteMethodNotAllowedHandler<TRequest extends HttpRequest = HttpRequest> = (context: HandlerContext<TRequest>, allowedMethods: readonly string[]) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-147",
        "language": "typescript",
        "filename": "api-http-router-147.ts",
        "content": "export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteParameters`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-148",
        "language": "typescript",
        "filename": "api-http-router-148.ts",
        "content": "export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteParameterValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-149",
        "language": "typescript",
        "filename": "api-http-router-149.ts",
        "content": "export type RouteParameterValue = string | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteRegistrationOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-150",
        "language": "typescript",
        "filename": "api-http-router-150.ts",
        "content": "export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`id`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest, TParams>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RouteRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-151",
        "language": "typescript",
        "filename": "api-http-router-151.ts",
        "content": "export interface RouteRegistry<TRequest extends HttpRequest = HttpRequest> {\n    all<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    controller(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    group(prefix: string, configure: RouteConfigure<TRequest>): void;\n    group(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>): void;\n    head<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    registerController(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    use(...middleware: readonly (RouteMiddleware<TRequest> | HttpMiddleware<RouteContext<TRequest>>)[]): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteRequestTargetError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-152",
        "language": "typescript",
        "filename": "api-http-router-152.ts",
        "content": "export declare class RouteRequestTargetError extends RouterError {\n    constructor(message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouterError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-153",
        "language": "typescript",
        "filename": "api-http-router-153.ts",
        "content": "export declare class RouterError extends Error {\n    readonly code: string;\n    constructor(code: string, message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-154",
        "language": "typescript",
        "filename": "api-http-router-154.ts",
        "content": "export interface RouterOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly autoHead?: boolean | undefined;\n    readonly autoOptions?: boolean | undefined;\n    readonly container?: unknown;\n    readonly logger?: unknown;\n    readonly methodNotAllowed?: boolean | RouteMethodNotAllowedHandler<TRequest> | undefined;\n    readonly notFound?: RouteHandler<TRequest> | undefined;\n    readonly trailingSlash?: \"ignore\" | \"strict\" | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`autoHead`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`autoOptions`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`container`",
            "Optional",
            "`unknown`"
          ],
          [
            "`logger`",
            "Optional",
            "`unknown`"
          ],
          [
            "`methodNotAllowed`",
            "Optional",
            "`boolean | RouteMethodNotAllowedHandler<TRequest> | undefined`"
          ],
          [
            "`notFound`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`"
          ],
          [
            "`trailingSlash`",
            "Optional",
            "`\"ignore\" | \"strict\" | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeFilename`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-155",
        "language": "typescript",
        "filename": "api-http-router-155.ts",
        "content": "export declare function sanitizeFilename(filename: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`filename`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`setCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-156",
        "language": "typescript",
        "filename": "api-http-router-156.ts",
        "content": "export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`body`",
            "Required",
            "`unknown`"
          ],
          [
            "`type`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`STANDARD_HTTP_METHODS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-157",
        "language": "typescript",
        "filename": "api-http-router-157.ts",
        "content": "export declare const STANDARD_HTTP_METHODS: readonly [\"DELETE\", \"GET\", \"HEAD\", \"OPTIONS\", \"PATCH\", \"POST\", \"PUT\"];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`StandardHttpMethod`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-158",
        "language": "typescript",
        "filename": "api-http-router-158.ts",
        "content": "export type StandardHttpMethod = (typeof STANDARD_HTTP_METHODS)[number];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TextBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-159",
        "language": "typescript",
        "filename": "api-http-router-159.ts",
        "content": "export interface TextBodyOptions extends BodyReaderOptions {\n    readonly encoding?: BufferEncoding | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`encoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`UrlEncodedBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-160",
        "language": "typescript",
        "filename": "api-http-router-160.ts",
        "content": "export interface UrlEncodedBodyOptions extends BodyReaderOptions {\n    readonly maxKeys?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxKeys`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`validateMultipartBoundary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-161",
        "language": "typescript",
        "filename": "api-http-router-161.ts",
        "content": "export declare function validateMultipartBoundary(boundary: string | undefined): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`boundary`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/node`",
      "text": "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`BadRequestError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`bodyParser`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`BodyParserOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`BodyReaderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`ClassConstructor`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`ConflictError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`ControllerActionDefinition`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`ControllerActionMap`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`ControllerActionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`ControllerDefinition`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`ControllerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`createApplication`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`createBodyParserMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`createHttpErrorHandler`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`CreateHttpErrorHandlerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`createNodeHttpApplication`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`createNodeHttpServer`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`createRouter`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_BODY_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_FIELDS`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_FIELDS_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_FILE_SIZE`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_FILES`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`DEFAULT_MAX_MULTIPART_BYTES`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`defineController`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`empty`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`emptyResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`ErrorLogEvent`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`ExtractParamNames`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`ExtractRouteParams`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`ForbiddenError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`getCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`getStatusTitle`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`HandlerContext`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`html`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`htmlResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`HttpError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`HttpErrorOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`HttpResponse`",
            "`const`",
            "Exported const from `@rovixjs-internal/node`."
          ],
          [
            "`HttpResponseInit`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`HttpRouter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`InternalServerError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`isJsonMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`isMultipartMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`isTextMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`isUrlEncodedMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`json`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`JsonBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`jsonResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`MethodNotAllowedError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`MultipartBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`MultipartData`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`MultipartFile`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`MultipartOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpApplication`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpApplicationHttpOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpApplicationOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpErrorHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpRequest`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpServerAdapter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NodeHttpServerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`NotFoundError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`ParseBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`ParsedMediaType`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`parseMediaType`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`parseMultipartBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`parseQueryString`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`parseRequestBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`PayloadTooLargeError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`ProblemDetails`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`readBodyBuffer`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`readJsonBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`readMultipartBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`readTextBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`readUrlEncodedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`redirect`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`redirectResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`registerController`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`RequestTimeoutError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`RouteContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteGroupOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteHandler`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`RouteInfo`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteMatch`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteMetadata`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteMiddleware`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`RouteParameters`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`RouteParameterValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/node`."
          ],
          [
            "`RouteRegistrationOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouteRegistry`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`RouterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`sanitizeFilename`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`ServiceUnavailableError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`setCachedBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`text`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`TextBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`textResponse`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ],
          [
            "`TooManyRequestsError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`UnauthorizedError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`UnprocessableEntityError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`UnsupportedMediaTypeError`",
            "`class`",
            "Exported class from `@rovixjs-internal/node`."
          ],
          [
            "`UrlEncodedBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/node`."
          ],
          [
            "`validateMultipartBoundary`",
            "`function`",
            "Exported function from `@rovixjs-internal/node`."
          ]
        ]
      }
    },
    {
      "title": "`BadRequestError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-162",
        "language": "typescript",
        "filename": "api-http-router-162.ts",
        "content": "export declare class BadRequestError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`bodyParser`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-163",
        "language": "typescript",
        "filename": "api-http-router-163.ts",
        "content": "export declare const bodyParser: typeof createBodyParserMiddleware;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`BodyParserOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-164",
        "language": "typescript",
        "filename": "api-http-router-164.ts",
        "content": "export interface BodyParserOptions extends ParseBodyOptions {\n    readonly limit?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`limit`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`BodyReaderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-165",
        "language": "typescript",
        "filename": "api-http-router-165.ts",
        "content": "export interface BodyReaderOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ClassConstructor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-166",
        "language": "typescript",
        "filename": "api-http-router-166.ts",
        "content": "export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConflictError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-167",
        "language": "typescript",
        "filename": "api-http-router-167.ts",
        "content": "export declare class ConflictError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-168",
        "language": "typescript",
        "filename": "api-http-router-168.ts",
        "content": "export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionMap`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-169",
        "language": "typescript",
        "filename": "api-http-router-169.ts",
        "content": "export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ControllerActionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-170",
        "language": "typescript",
        "filename": "api-http-router-170.ts",
        "content": "export interface ControllerActionOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly action?: string | undefined;\n    readonly handler?: RouteHandler<TRequest> | undefined;\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`action`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`handler`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`"
          ],
          [
            "`id`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ControllerDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-171",
        "language": "typescript",
        "filename": "api-http-router-171.ts",
        "content": "export interface ControllerDefinition<TRequest extends HttpRequest = HttpRequest> {\n    readonly [CONTROLLER_DEFINITION_BRAND]?: true | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    register(routes: RouteRegistry<TRequest>, container?: unknown): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`[CONTROLLER_DEFINITION_BRAND]`",
            "Optional",
            "`true | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`register`",
            "Required",
            "`void`"
          ]
        ]
      }
    },
    {
      "title": "`ControllerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-172",
        "language": "typescript",
        "filename": "api-http-router-172.ts",
        "content": "export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly container?: unknown;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Optional",
            "`unknown`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`routes`",
            "Optional",
            "`ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`createApplication`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-173",
        "language": "typescript",
        "filename": "api-http-router-173.ts",
        "content": "export declare const createApplication: typeof createNodeHttpApplication;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`createBodyParserMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-174",
        "language": "typescript",
        "filename": "api-http-router-174.ts",
        "content": "export declare function createBodyParserMiddleware<TContext extends {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n} = {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n}>(options?: BodyParserOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`BodyParserOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createHttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-175",
        "language": "typescript",
        "filename": "api-http-router-175.ts",
        "content": "export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CreateHttpErrorHandlerOptions`"
          ]
        ]
      }
    },
    {
      "title": "`CreateHttpErrorHandlerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-176",
        "language": "typescript",
        "filename": "api-http-router-176.ts",
        "content": "export interface CreateHttpErrorHandlerOptions {\n    readonly correlationIdHeader?: string | undefined;\n    readonly defaultErrorMessage?: string | undefined;\n    readonly defaultHeaders?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly environment?: \"development\" | \"production\" | \"test\" | undefined;\n    readonly logger?: ((event: ErrorLogEvent) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`correlationIdHeader`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`defaultErrorMessage`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`defaultHeaders`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`"
          ],
          [
            "`environment`",
            "Optional",
            "`\"development\" | \"production\" | \"test\" | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`((event: ErrorLogEvent) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`createNodeHttpApplication`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-177",
        "language": "typescript",
        "filename": "api-http-router-177.ts",
        "content": "export declare function createNodeHttpApplication<T = unknown>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`NodeHttpApplicationOptions<T>`"
          ]
        ]
      }
    },
    {
      "title": "`createNodeHttpServer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-178",
        "language": "typescript",
        "filename": "api-http-router-178.ts",
        "content": "export declare function createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`NodeHttpServerOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createRouter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-179",
        "language": "typescript",
        "filename": "api-http-router-179.ts",
        "content": "export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`configure`",
            "Required",
            "`RouteConfigure<TRequest>`"
          ],
          [
            "`options`",
            "Optional",
            "`RouterOptions<TRequest>`"
          ]
        ]
      }
    },
    {
      "title": "`DEFAULT_MAX_BODY_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-180",
        "language": "typescript",
        "filename": "api-http-router-180.ts",
        "content": "export declare const DEFAULT_MAX_BODY_BYTES = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-181",
        "language": "typescript",
        "filename": "api-http-router-181.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS = 1000;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FIELDS_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-182",
        "language": "typescript",
        "filename": "api-http-router-182.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILE_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-183",
        "language": "typescript",
        "filename": "api-http-router-183.ts",
        "content": "export declare const DEFAULT_MAX_FILE_SIZE = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_FILES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-184",
        "language": "typescript",
        "filename": "api-http-router-184.ts",
        "content": "export declare const DEFAULT_MAX_FILES = 10;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-185",
        "language": "typescript",
        "filename": "api-http-router-185.ts",
        "content": "export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`defineController`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-186",
        "language": "typescript",
        "filename": "api-http-router-186.ts",
        "content": "export declare function defineController<TRequest extends HttpRequest = HttpRequest>(definition: {\n    readonly controller?: ClassConstructor | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void);\n} | ((routes: RouteRegistry<TRequest>) => void)): ControllerDefinition<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`{     readonly controller?: ClassConstructor | undefined;     readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;     readonly name?: string | undefined;     readonly prefix?: string | undefined;     readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void); } | ((routes: RouteRegistry<TRequest>) => void)`"
          ]
        ]
      }
    },
    {
      "title": "`empty`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-187",
        "language": "typescript",
        "filename": "api-http-router-187.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`emptyResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-188",
        "language": "typescript",
        "filename": "api-http-router-188.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`ErrorLogEvent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-189",
        "language": "typescript",
        "filename": "api-http-router-189.ts",
        "content": "export interface ErrorLogEvent {\n    readonly correlationId: string;\n    readonly error: unknown;\n    readonly level: \"error\" | \"warn\";\n    readonly message: string;\n    readonly request: HttpRequest;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`correlationId`",
            "Required",
            "`string`"
          ],
          [
            "`error`",
            "Required",
            "`unknown`"
          ],
          [
            "`level`",
            "Required",
            "`\"error\" | \"warn\"`"
          ],
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ]
        ]
      }
    },
    {
      "title": "`ExtractParamNames`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-190",
        "language": "typescript",
        "filename": "api-http-router-190.ts",
        "content": "export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ExtractRouteParams`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-191",
        "language": "typescript",
        "filename": "api-http-router-191.ts",
        "content": "export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{\n    [K in ExtractParamNames<TPath>]: RouteParameterValue;\n} & Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ForbiddenError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-192",
        "language": "typescript",
        "filename": "api-http-router-192.ts",
        "content": "export declare class ForbiddenError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-193",
        "language": "typescript",
        "filename": "api-http-router-193.ts",
        "content": "export declare function getCachedBody(request: HttpRequest): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ]
        ]
      }
    },
    {
      "title": "`getStatusTitle`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-194",
        "language": "typescript",
        "filename": "api-http-router-194.ts",
        "content": "export declare function getStatusTitle(statusCode: number): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`statusCode`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-195",
        "language": "typescript",
        "filename": "api-http-router-195.ts",
        "content": "export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`html`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-196",
        "language": "typescript",
        "filename": "api-http-router-196.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`htmlResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-197",
        "language": "typescript",
        "filename": "api-http-router-197.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-198",
        "language": "typescript",
        "filename": "api-http-router-198.ts",
        "content": "export declare class HttpError extends Error {\n    readonly code: string;\n    readonly expose: boolean;\n    headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly statusCode: number;\n    readonly title: string;\n    constructor(statusCode: number, message?: string, options?: HttpErrorOptions);\n    withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpErrorOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-199",
        "language": "typescript",
        "filename": "api-http-router-199.ts",
        "content": "export interface HttpErrorOptions {\n    readonly cause?: unknown;\n    readonly code?: string | undefined;\n    readonly expose?: boolean | undefined;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly title?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ],
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`expose`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`"
          ],
          [
            "`title`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`HttpResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-200",
        "language": "typescript",
        "filename": "api-http-router-200.ts",
        "content": "export interface HttpResponse {\n    readonly body?: string | Uint8Array;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>>;\n    readonly statusCode: number;\n}\nexport declare const HttpResponse: Readonly<{\n    empty: typeof emptyResponse;\n    html: typeof htmlResponse;\n    json: typeof jsonResponse;\n    redirect: typeof redirectResponse;\n    text: typeof textResponse;\n}>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`HttpResponseInit`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-201",
        "language": "typescript",
        "filename": "api-http-router-201.ts",
        "content": "export interface HttpResponseInit {\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;\n    readonly statusCode?: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>`"
          ],
          [
            "`statusCode`",
            "Optional",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HttpRouter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-202",
        "language": "typescript",
        "filename": "api-http-router-202.ts",
        "content": "export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {\n    readonly findAllowedMethods: (url: string) => readonly string[];\n    readonly handle: HttpHandler<TRequest>;\n    readonly routes: readonly RouteInfo[];\n    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`findAllowedMethods`",
            "Required",
            "`(url: string) => readonly string[]`"
          ],
          [
            "`handle`",
            "Required",
            "`HttpHandler<TRequest>`"
          ],
          [
            "`routes`",
            "Required",
            "`readonly RouteInfo[]`"
          ],
          [
            "`match`",
            "Required",
            "`RouteMatch<TParams> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`InternalServerError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-203",
        "language": "typescript",
        "filename": "api-http-router-203.ts",
        "content": "export declare class InternalServerError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`isJsonMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-204",
        "language": "typescript",
        "filename": "api-http-router-204.ts",
        "content": "export declare function isJsonMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isMultipartMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-205",
        "language": "typescript",
        "filename": "api-http-router-205.ts",
        "content": "export declare function isMultipartMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isTextMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-206",
        "language": "typescript",
        "filename": "api-http-router-206.ts",
        "content": "export declare function isTextMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isUrlEncodedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-207",
        "language": "typescript",
        "filename": "api-http-router-207.ts",
        "content": "export declare function isUrlEncodedMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`json`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-208",
        "language": "typescript",
        "filename": "api-http-router-208.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`JsonBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-209",
        "language": "typescript",
        "filename": "api-http-router-209.ts",
        "content": "export interface JsonBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly strictMediaType?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`strictMediaType`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`jsonResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-210",
        "language": "typescript",
        "filename": "api-http-router-210.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`MethodNotAllowedError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-211",
        "language": "typescript",
        "filename": "api-http-router-211.ts",
        "content": "export declare class MethodNotAllowedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MultipartBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-212",
        "language": "typescript",
        "filename": "api-http-router-212.ts",
        "content": "export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MultipartData`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-213",
        "language": "typescript",
        "filename": "api-http-router-213.ts",
        "content": "export interface MultipartData {\n    readonly fields: Readonly<Record<string, string | readonly string[]>>;\n    readonly files: readonly MultipartFile[];\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`fields`",
            "Required",
            "`Readonly<Record<string, string | readonly string[]>>`"
          ],
          [
            "`files`",
            "Required",
            "`readonly MultipartFile[]`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartFile`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-214",
        "language": "typescript",
        "filename": "api-http-router-214.ts",
        "content": "export interface MultipartFile {\n    readonly contentType: string;\n    readonly data: Buffer;\n    readonly filename: string;\n    readonly headers: Readonly<Record<string, string>>;\n    readonly name: string;\n    readonly size: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`contentType`",
            "Required",
            "`string`"
          ],
          [
            "`data`",
            "Required",
            "`Buffer`"
          ],
          [
            "`filename`",
            "Required",
            "`string`"
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`size`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`MultipartOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-215",
        "language": "typescript",
        "filename": "api-http-router-215.ts",
        "content": "export interface MultipartOptions {\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n    readonly maxTotalBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxTotalBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`NodeHttpApplication`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-216",
        "language": "typescript",
        "filename": "api-http-router-216.ts",
        "content": "export interface NodeHttpApplication<T = unknown> extends CoreApplication<T> {\n    readonly address: HttpServerAddress | undefined;\n    readonly router: HttpRouter<NodeHttpRequest>;\n    readonly server: NodeHttpServerAdapter;\n    close(signal?: AbortSignal): Promise<void>;\n    handle(request: NodeHttpRequest): Promise<HttpResponse>;\n    listen(port?: number, host?: string): Promise<HttpServerAddress>;\n    use(...middleware: readonly (RouteMiddleware<NodeHttpRequest> | HttpMiddleware<RouteContext<NodeHttpRequest>>)[]): this;\n    all<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    controller(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;\n    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    get<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    group(prefix: string, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;\n    group(prefix: string, options: RouteGroupOptions<NodeHttpRequest>, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;\n    head<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    options<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    post<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    put<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    registerController(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`NodeHttpApplicationHttpOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-217",
        "language": "typescript",
        "filename": "api-http-router-217.ts",
        "content": "export interface NodeHttpApplicationHttpOptions extends HttpServerConfigurationInput {\n    readonly handleRequestError?: NodeHttpErrorHandler | undefined;\n    readonly onError?: ((cause: unknown) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`handleRequestError`",
            "Optional",
            "`NodeHttpErrorHandler | undefined`"
          ],
          [
            "`onError`",
            "Optional",
            "`((cause: unknown) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`NodeHttpApplicationOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-218",
        "language": "typescript",
        "filename": "api-http-router-218.ts",
        "content": "export interface NodeHttpApplicationOptions<T = unknown> {\n    readonly bodyParser?: boolean | BodyParserOptions | undefined;\n    readonly configuration?: ConfigurationDefinition<T> | undefined;\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly handler?: NodeHttpHandler | undefined;\n    readonly http?: NodeHttpApplicationHttpOptions | undefined;\n    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;\n    readonly logger?: CoreLogger | undefined;\n    readonly observability?: HttpMiddleware<RouteContext<NodeHttpRequest>> | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n    readonly rollbackTimeoutMs?: number | undefined;\n    readonly router?: RouterOptions<NodeHttpRequest> | undefined;\n    readonly routes?: ((routes: RouteRegistry<NodeHttpRequest>) => void) | undefined;\n    readonly shutdownTimeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`bodyParser`",
            "Optional",
            "`boolean | BodyParserOptions | undefined`"
          ],
          [
            "`configuration`",
            "Optional",
            "`ConfigurationDefinition<T> | undefined`"
          ],
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`"
          ],
          [
            "`handler`",
            "Optional",
            "`NodeHttpHandler | undefined`"
          ],
          [
            "`http`",
            "Optional",
            "`NodeHttpApplicationHttpOptions | undefined`"
          ],
          [
            "`initialize`",
            "Optional",
            "`((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`CoreLogger | undefined`"
          ],
          [
            "`observability`",
            "Optional",
            "`HttpMiddleware<RouteContext<NodeHttpRequest>> | undefined`"
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`"
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`"
          ],
          [
            "`rollbackTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`router`",
            "Optional",
            "`RouterOptions<NodeHttpRequest> | undefined`"
          ],
          [
            "`routes`",
            "Optional",
            "`((routes: RouteRegistry<NodeHttpRequest>) => void) | undefined`"
          ],
          [
            "`shutdownTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`NodeHttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-219",
        "language": "typescript",
        "filename": "api-http-router-219.ts",
        "content": "export type NodeHttpErrorHandler = HttpErrorHandler<NodeHttpRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`NodeHttpHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-220",
        "language": "typescript",
        "filename": "api-http-router-220.ts",
        "content": "export type NodeHttpHandler = HttpHandler<NodeHttpRequest>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`NodeHttpRequest`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-221",
        "language": "typescript",
        "filename": "api-http-router-221.ts",
        "content": "export interface NodeHttpRequest extends HttpRequest {\n    readonly raw: IncomingMessage;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`raw`",
            "Required",
            "`IncomingMessage`"
          ]
        ]
      }
    },
    {
      "title": "`NodeHttpServerAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-222",
        "language": "typescript",
        "filename": "api-http-router-222.ts",
        "content": "export interface NodeHttpServerAdapter extends HttpServerAdapter {\n    readonly nativeServer: Server;\n    listen(override?: HttpServerConfigurationInput): Promise<HttpServerAddress>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`nativeServer`",
            "Required",
            "`Server`"
          ],
          [
            "`listen`",
            "Required",
            "`Promise<HttpServerAddress>`"
          ]
        ]
      }
    },
    {
      "title": "`NodeHttpServerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-223",
        "language": "typescript",
        "filename": "api-http-router-223.ts",
        "content": "export interface NodeHttpServerOptions extends HttpServerConfigurationInput {\n    readonly handleRequestError?: NodeHttpErrorHandler | undefined;\n    readonly handler: NodeHttpHandler;\n    readonly onError?: ((cause: unknown) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`handleRequestError`",
            "Optional",
            "`NodeHttpErrorHandler | undefined`"
          ],
          [
            "`handler`",
            "Required",
            "`NodeHttpHandler`"
          ],
          [
            "`onError`",
            "Optional",
            "`((cause: unknown) => void) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`NotFoundError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-224",
        "language": "typescript",
        "filename": "api-http-router-224.ts",
        "content": "export declare class NotFoundError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ParseBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-225",
        "language": "typescript",
        "filename": "api-http-router-225.ts",
        "content": "export interface ParseBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly allowMissingContentType?: boolean | undefined;\n    readonly defaultEncoding?: BufferEncoding | undefined;\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`allowMissingContentType`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`defaultEncoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ],
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ParsedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-226",
        "language": "typescript",
        "filename": "api-http-router-226.ts",
        "content": "export interface ParsedMediaType {\n    readonly essence: string;\n    readonly parameters: Readonly<Record<string, string>>;\n    readonly type: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`"
          ],
          [
            "`parameters`",
            "Required",
            "`Readonly<Record<string, string>>`"
          ],
          [
            "`type`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`parseMediaType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-227",
        "language": "typescript",
        "filename": "api-http-router-227.ts",
        "content": "export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`headerValue`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`parseMultipartBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-228",
        "language": "typescript",
        "filename": "api-http-router-228.ts",
        "content": "export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`buffer`",
            "Required",
            "`Buffer`"
          ],
          [
            "`boundary`",
            "Required",
            "`string`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartOptions`"
          ]
        ]
      }
    },
    {
      "title": "`parseQueryString`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-229",
        "language": "typescript",
        "filename": "api-http-router-229.ts",
        "content": "export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`queryString`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`parseRequestBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-230",
        "language": "typescript",
        "filename": "api-http-router-230.ts",
        "content": "export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ParseBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`PayloadTooLargeError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-231",
        "language": "typescript",
        "filename": "api-http-router-231.ts",
        "content": "export declare class PayloadTooLargeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProblemDetails`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-232",
        "language": "typescript",
        "filename": "api-http-router-232.ts",
        "content": "export interface ProblemDetails {\n    readonly code?: string | undefined;\n    readonly correlationId?: string | undefined;\n    readonly detail?: string | undefined;\n    readonly diagnostics?: Readonly<Record<string, unknown>> | undefined;\n    readonly instance?: string | undefined;\n    readonly invalidParams?: readonly unknown[] | undefined;\n    readonly stack?: string | undefined;\n    readonly status: number;\n    readonly title: string;\n    readonly type: string;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`correlationId`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`detail`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`diagnostics`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ],
          [
            "`instance`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`invalidParams`",
            "Optional",
            "`readonly unknown[] | undefined`"
          ],
          [
            "`stack`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`status`",
            "Required",
            "`number`"
          ],
          [
            "`title`",
            "Required",
            "`string`"
          ],
          [
            "`type`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`readBodyBuffer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-233",
        "language": "typescript",
        "filename": "api-http-router-233.ts",
        "content": "export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`BodyReaderOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-234",
        "language": "typescript",
        "filename": "api-http-router-234.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`JsonBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readMultipartBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-235",
        "language": "typescript",
        "filename": "api-http-router-235.ts",
        "content": "export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`MultipartBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-236",
        "language": "typescript",
        "filename": "api-http-router-236.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`TextBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readUrlEncodedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-237",
        "language": "typescript",
        "filename": "api-http-router-237.ts",
        "content": "export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`UrlEncodedBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`redirect`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-238",
        "language": "typescript",
        "filename": "api-http-router-238.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`redirectResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-239",
        "language": "typescript",
        "filename": "api-http-router-239.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`registerController`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-240",
        "language": "typescript",
        "filename": "api-http-router-240.ts",
        "content": "export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`routes`",
            "Required",
            "`RouteRegistry<TRequest>`"
          ],
          [
            "`controller`",
            "Required",
            "`ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void)`"
          ],
          [
            "`options`",
            "Optional",
            "`ControllerOptions<TRequest>`"
          ]
        ]
      }
    },
    {
      "title": "`RequestTimeoutError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-241",
        "language": "typescript",
        "filename": "api-http-router-241.ts",
        "content": "export declare class RequestTimeoutError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-242",
        "language": "typescript",
        "filename": "api-http-router-242.ts",
        "content": "export interface RouteContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly allowedMethods?: readonly string[] | undefined;\n    body?: unknown;\n    readonly container?: unknown;\n    readonly headers: TRequest[\"headers\"];\n    readonly logger?: unknown;\n    readonly metadata: RouteMetadata;\n    readonly method: string;\n    readonly metrics?: unknown;\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly query: Readonly<Record<string, string | readonly string[]>>;\n    readonly queryString: string;\n    readonly raw?: unknown;\n    readonly request: TRequest;\n    readonly route?: RouteInfo | undefined;\n    readonly signal: AbortSignal;\n    readonly span?: unknown;\n    readonly state: Record<string, unknown>;\n    readonly trace?: unknown;\n    readonly url: string;\n    empty(init?: HttpResponseInit | number): HttpResponse;\n    getHeader(name: string): string | undefined;\n    getParam<K extends keyof TParams>(name: K): TParams[K];\n    getParam(name: string): string | undefined;\n    getQuery(name: string): string | undefined;\n    getQueryAll(name: string): readonly string[];\n    html(data: string, init?: HttpResponseInit | number): HttpResponse;\n    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;\n    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;\n    readBody(options?: BodyReaderOptions): Promise<Buffer>;\n    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;\n    // ... additional members declared in .d.ts\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteGroupOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-243",
        "language": "typescript",
        "filename": "api-http-router-243.ts",
        "content": "export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RouteHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-244",
        "language": "typescript",
        "filename": "api-http-router-244.ts",
        "content": "export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteInfo`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-245",
        "language": "typescript",
        "filename": "api-http-router-245.ts",
        "content": "export interface RouteInfo {\n    readonly id: string;\n    readonly metadata: RouteMetadata;\n    readonly methods: readonly string[];\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`id`",
            "Required",
            "`string`"
          ],
          [
            "`metadata`",
            "Required",
            "`RouteMetadata`"
          ],
          [
            "`methods`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`path`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`RouteMatch`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-246",
        "language": "typescript",
        "filename": "api-http-router-246.ts",
        "content": "export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly queryString: string;\n    readonly route: RouteInfo;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`params`",
            "Required",
            "`TParams`"
          ],
          [
            "`pathname`",
            "Required",
            "`string`"
          ],
          [
            "`queryString`",
            "Required",
            "`string`"
          ],
          [
            "`route`",
            "Required",
            "`RouteInfo`"
          ]
        ]
      }
    },
    {
      "title": "`RouteMetadata`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-247",
        "language": "typescript",
        "filename": "api-http-router-247.ts",
        "content": "export interface RouteMetadata {\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-248",
        "language": "typescript",
        "filename": "api-http-router-248.ts",
        "content": "export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteParameters`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-249",
        "language": "typescript",
        "filename": "api-http-router-249.ts",
        "content": "export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteParameterValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-250",
        "language": "typescript",
        "filename": "api-http-router-250.ts",
        "content": "export type RouteParameterValue = string | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouteRegistrationOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-251",
        "language": "typescript",
        "filename": "api-http-router-251.ts",
        "content": "export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`id`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest, TParams>[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RouteRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-252",
        "language": "typescript",
        "filename": "api-http-router-252.ts",
        "content": "export interface RouteRegistry<TRequest extends HttpRequest = HttpRequest> {\n    all<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    controller(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    group(prefix: string, configure: RouteConfigure<TRequest>): void;\n    group(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>): void;\n    head<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    registerController(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    use(...middleware: readonly (RouteMiddleware<TRequest> | HttpMiddleware<RouteContext<TRequest>>)[]): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RouterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-253",
        "language": "typescript",
        "filename": "api-http-router-253.ts",
        "content": "export interface RouterOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly autoHead?: boolean | undefined;\n    readonly autoOptions?: boolean | undefined;\n    readonly container?: unknown;\n    readonly logger?: unknown;\n    readonly methodNotAllowed?: boolean | RouteMethodNotAllowedHandler<TRequest> | undefined;\n    readonly notFound?: RouteHandler<TRequest> | undefined;\n    readonly trailingSlash?: \"ignore\" | \"strict\" | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`autoHead`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`autoOptions`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`container`",
            "Optional",
            "`unknown`"
          ],
          [
            "`logger`",
            "Optional",
            "`unknown`"
          ],
          [
            "`methodNotAllowed`",
            "Optional",
            "`boolean | RouteMethodNotAllowedHandler<TRequest> | undefined`"
          ],
          [
            "`notFound`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`"
          ],
          [
            "`trailingSlash`",
            "Optional",
            "`\"ignore\" | \"strict\" | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeFilename`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-254",
        "language": "typescript",
        "filename": "api-http-router-254.ts",
        "content": "export declare function sanitizeFilename(filename: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`filename`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`ServiceUnavailableError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-255",
        "language": "typescript",
        "filename": "api-http-router-255.ts",
        "content": "export declare class ServiceUnavailableError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`setCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-256",
        "language": "typescript",
        "filename": "api-http-router-256.ts",
        "content": "export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`body`",
            "Required",
            "`unknown`"
          ],
          [
            "`type`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`text`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-257",
        "language": "typescript",
        "filename": "api-http-router-257.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`TextBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-258",
        "language": "typescript",
        "filename": "api-http-router-258.ts",
        "content": "export interface TextBodyOptions extends BodyReaderOptions {\n    readonly encoding?: BufferEncoding | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`encoding`",
            "Optional",
            "`BufferEncoding | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`textResponse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-259",
        "language": "typescript",
        "filename": "api-http-router-259.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`"
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`"
          ]
        ]
      }
    },
    {
      "title": "`TooManyRequestsError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-260",
        "language": "typescript",
        "filename": "api-http-router-260.ts",
        "content": "export declare class TooManyRequestsError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnauthorizedError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-261",
        "language": "typescript",
        "filename": "api-http-router-261.ts",
        "content": "export declare class UnauthorizedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnprocessableEntityError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-262",
        "language": "typescript",
        "filename": "api-http-router-262.ts",
        "content": "export declare class UnprocessableEntityError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UnsupportedMediaTypeError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-263",
        "language": "typescript",
        "filename": "api-http-router-263.ts",
        "content": "export declare class UnsupportedMediaTypeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`UrlEncodedBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-264",
        "language": "typescript",
        "filename": "api-http-router-264.ts",
        "content": "export interface UrlEncodedBodyOptions extends BodyReaderOptions {\n    readonly maxKeys?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxKeys`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`validateMultipartBoundary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-http-router-code-265",
        "language": "typescript",
        "filename": "api-http-router-265.ts",
        "content": "export declare function validateMultipartBoundary(boundary: string | undefined): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`boundary`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    }
  ]
};

export default doc;
