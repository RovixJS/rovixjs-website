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
      "id": "createrouter",
      "text": "`createRouter`",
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
      "id": "@rovixjs-internalnode",
      "text": "`@rovixjs-internal/node`",
      "level": 2
    },
    {
      "id": "createapplication",
      "text": "`createApplication`",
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
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "Canonical",
          "Re-exports",
          "Total AST",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/http`",
            "92",
            "0",
            "92",
            "Implemented",
            "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers."
          ],
          [
            "`@rovixjs-internal/router`",
            "34",
            "35",
            "69",
            "Implemented",
            "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers."
          ],
          [
            "`@rovixjs-internal/node`",
            "11",
            "93",
            "104",
            "Implemented",
            "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/http`",
      "text": "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92** (**92** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`BadRequestError`](#badrequesterror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 400 Bad Request."
          ],
          [
            "[`bodyParser`](#bodyparser)",
            "`const`",
            "Public",
            "Primary alias export for createBodyParserMiddleware."
          ],
          [
            "[`BodyParserOptions`](#bodyparseroptions)",
            "`interface`",
            "Public",
            "Options extending ParseBodyOptions for bodyParser/createBodyParserMiddleware adding a limit alias for maxBytes."
          ],
          [
            "[`BodyReaderOptions`](#bodyreaderoptions)",
            "`interface`",
            "Public",
            "Base options interface for body readers specifying the maximum permitted byte limit."
          ],
          [
            "[`ComposedMiddleware`](#composedmiddleware)",
            "`type`",
            "Public",
            "Compiled async pipeline function produced by composeMiddleware that executes middleware and terminal handler for a context."
          ],
          [
            "[`composeMiddleware`](#composemiddleware)",
            "`function`",
            "Public",
            "Compiles an ordered array of middleware and a terminal function into a single async pipeline with guarded next() continuations."
          ],
          [
            "[`ConflictError`](#conflicterror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 409 Conflict."
          ],
          [
            "[`createBodyParserMiddleware`](#createbodyparsermiddleware)",
            "`function`",
            "Public",
            "Creates an HttpMiddleware that automatically parses non-GET/HEAD/OPTIONS request bodies and assigns context.body before calling next()."
          ],
          [
            "[`createHttpErrorHandler`](#createhttperrorhandler)",
            "`function`",
            "Public",
            "Creates an HttpErrorHandler that formats thrown errors into RFC 7807 application/problem+json HttpResponse objects."
          ],
          [
            "[`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions)",
            "`interface`",
            "Public",
            "Configuration options for createHttpErrorHandler controlling correlation header, default message, headers, environment, and logger hook."
          ],
          [
            "[`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)",
            "`const`",
            "Public",
            "Default maximum request body byte limit (1,048,576 bytes / 1 MB) enforced by readBodyBuffer."
          ],
          [
            "[`DEFAULT_MAX_FIELDS`](#defaultmaxfields)",
            "`const`",
            "Public",
            "Default maximum number of non-file multipart form fields (1000)."
          ],
          [
            "[`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize)",
            "`const`",
            "Public",
            "Default maximum cumulative byte size (1,048,576 bytes / 1 MB) across all non-file multipart form fields."
          ],
          [
            "[`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize)",
            "`const`",
            "Public",
            "Default maximum byte size (10,485,760 bytes / 10 MB) per uploaded multipart file part."
          ],
          [
            "[`DEFAULT_MAX_FILES`](#defaultmaxfiles)",
            "`const`",
            "Public",
            "Default maximum number of uploaded file parts (10) in a multipart payload."
          ],
          [
            "[`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)",
            "`const`",
            "Public",
            "Default maximum total byte size (10,485,760 bytes / 10 MB) for multipart request bodies."
          ],
          [
            "[`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration)",
            "`const`",
            "Public",
            "Frozen default HTTP server configuration targeting loopback host '127.0.0.1' and port 3000."
          ],
          [
            "[`empty`](#empty)",
            "`function`",
            "Public",
            "Direct named alias export of emptyResponse."
          ],
          [
            "[`emptyResponse`](#emptyresponse)",
            "`function`",
            "Public",
            "Builds a frozen bodyless HttpResponse defaulting to status 204 No Content."
          ],
          [
            "[`ErrorLogEvent`](#errorlogevent)",
            "`interface`",
            "Public",
            "Structured error log payload passed to the logger callback configured in createHttpErrorHandler."
          ],
          [
            "[`ForbiddenError`](#forbiddenerror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 403 Forbidden."
          ],
          [
            "[`getCachedBody`](#getcachedbody)",
            "`function`",
            "Internal / Plumbing",
            "Retrieves any previously parsed body stored for an HttpRequest in the internal WeakMap cache."
          ],
          [
            "[`getStatusTitle`](#getstatustitle)",
            "`function`",
            "Public",
            "Resolves a canonical HTTP reason phrase for common 4xx and 5xx status codes with 400/500 fallbacks."
          ],
          [
            "[`html`](#html)",
            "`function`",
            "Public",
            "Direct named alias export of htmlResponse."
          ],
          [
            "[`htmlResponse`](#htmlresponse)",
            "`function`",
            "Public",
            "Builds a frozen HttpResponse with an HTML string body and default UTF-8 text/html Content-Type header."
          ],
          [
            "[`HttpAdapterError`](#httpadaptererror)",
            "`class`",
            "Public",
            "Base error class for HTTP adapter configuration, lifecycle state, startup, shutdown, and response validation errors."
          ],
          [
            "[`HttpError`](#httperror)",
            "`class`",
            "Public",
            "Base HTTP error class carrying statusCode, stable code, expose flag, Problem Details title, and optional headers."
          ],
          [
            "[`HttpErrorHandler`](#httperrorhandler)",
            "`type`",
            "Public",
            "Function type for translating a thrown error cause and request into an HttpResponse."
          ],
          [
            "[`HttpErrorOptions`](#httperroroptions)",
            "`interface`",
            "Public",
            "Options object for customizing HttpError cause, machine code, exposure flag, response headers, and Problem Details title."
          ],
          [
            "[`HttpHandler`](#httphandler)",
            "`type`",
            "Public",
            "Function type for a transport-neutral request handler taking an HttpRequest and returning an HttpResponse synchronously or asynchronously."
          ],
          [
            "[`HttpMiddleware`](#httpmiddleware)",
            "`type`",
            "Public",
            "Function type for onion-style middleware receiving a context and a guarded next() continuation."
          ],
          [
            "[`HttpRequest`](#httprequest)",
            "`interface`",
            "Public",
            "Transport-neutral read-only HTTP request contract exposing a streaming body, headers, method, abort signal, and URL."
          ],
          [
            "[`HttpRequestHeaderValue`](#httprequestheadervalue)",
            "`type`",
            "Public",
            "Type alias representing an incoming HTTP request header value as a single string, readonly string array, or undefined."
          ],
          [
            "[`HttpResponse`](#httpresponse)",
            "`const`",
            "Public",
            "Merged TypeScript interface (statusCode, optional headers, optional string or Uint8Array body) and frozen companion factory namespace (empty, html, json, redirect, text)."
          ],
          [
            "[`HttpResponseError`](#httpresponseerror)",
            "`class`",
            "Public",
            "Adapter error thrown when constructing or writing an invalid HTTP response (header CRLF injection, invalid redirect, or invalid statusCode)."
          ],
          [
            "[`HttpResponseHeaderValue`](#httpresponseheadervalue)",
            "`type`",
            "Public",
            "Type alias representing an outgoing HTTP response header value as a number, string, or readonly string array."
          ],
          [
            "[`HttpResponseInit`](#httpresponseinit)",
            "`interface`",
            "Public",
            "Optional configuration object passed to response builder helpers to override statusCode and custom headers."
          ],
          [
            "[`HttpServerAdapter`](#httpserveradapter)",
            "`interface`",
            "Public",
            "Transport-agnostic server adapter interface for observing address, configuration, and state and controlling listen/close lifecycle."
          ],
          [
            "[`HttpServerAddress`](#httpserveraddress)",
            "`interface`",
            "Public",
            "Resolved bound TCP socket address interface exposing family, host, and port."
          ],
          [
            "[`HttpServerConfiguration`](#httpserverconfiguration)",
            "`interface`",
            "Public",
            "Resolved, non-optional server bind configuration interface containing host and port."
          ],
          [
            "[`HttpServerConfigurationError`](#httpserverconfigurationerror)",
            "`class`",
            "Public",
            "Adapter error thrown when resolved host or port server configuration fails validation."
          ],
          [
            "[`HttpServerConfigurationInput`](#httpserverconfigurationinput)",
            "`interface`",
            "Public",
            "Optional input configuration interface for specifying server host and port."
          ],
          [
            "[`HttpServerShutdownError`](#httpservershutdownerror)",
            "`class`",
            "Public",
            "Adapter error wrapping failures encountered while closing the HTTP server."
          ],
          [
            "[`HttpServerStartupError`](#httpserverstartuperror)",
            "`class`",
            "Public",
            "Adapter error wrapping failures encountered while binding and starting the HTTP server."
          ],
          [
            "[`HttpServerState`](#httpserverstate)",
            "`type`",
            "Public",
            "String literal union representing the six lifecycle states of an HttpServerAdapter: 'idle' | 'starting' | 'listening' | 'closing' | 'closed' | 'failed'."
          ],
          [
            "[`HttpServerStateError`](#httpserverstateerror)",
            "`class`",
            "Public",
            "Adapter error thrown when an operation is attempted while the HTTP server is in an incompatible HttpServerState."
          ],
          [
            "[`InternalServerError`](#internalservererror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 500 Internal Server Error with expose defaulted to false."
          ],
          [
            "[`isJsonMediaType`](#isjsonmediatype)",
            "`function`",
            "Public",
            "Checks whether a lowercased media type essence represents JSON ('application/json' or '+json' structured suffix)."
          ],
          [
            "[`isMultipartMediaType`](#ismultipartmediatype)",
            "`function`",
            "Public",
            "Checks whether a lowercased media type essence equals 'multipart/form-data'."
          ],
          [
            "[`isTextMediaType`](#istextmediatype)",
            "`function`",
            "Public",
            "Checks whether a lowercased media type essence belongs to the 'text/*' family."
          ],
          [
            "[`isUrlEncodedMediaType`](#isurlencodedmediatype)",
            "`function`",
            "Public",
            "Checks whether a lowercased media type essence equals 'application/x-www-form-urlencoded'."
          ],
          [
            "[`json`](#json)",
            "`function`",
            "Public",
            "Direct named alias export of jsonResponse."
          ],
          [
            "[`JsonBodyOptions`](#jsonbodyoptions)",
            "`interface`",
            "Public",
            "Options extending BodyReaderOptions for readJsonBody supporting empty bodies and strict JSON media-type checking."
          ],
          [
            "[`jsonResponse`](#jsonresponse)",
            "`function`",
            "Public",
            "Builds a frozen HttpResponse with a JSON-serialized body and default UTF-8 application/json Content-Type header."
          ],
          [
            "[`MethodNotAllowedError`](#methodnotallowederror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 405 Method Not Allowed."
          ],
          [
            "[`MiddlewareContinuationError`](#middlewarecontinuationerror)",
            "`class`",
            "Public",
            "Error thrown when a middleware invokes next() more than once or after the middleware has already completed."
          ],
          [
            "[`MiddlewareContinuationFailure`](#middlewarecontinuationfailure)",
            "`type`",
            "Public",
            "Discriminated string union ('inactive' | 'repeated') describing invalid middleware next() calls."
          ],
          [
            "[`MiddlewareNext`](#middlewarenext)",
            "`type`",
            "Public",
            "Continuation callback type passed to HttpMiddleware to invoke the next middleware or terminal handler."
          ],
          [
            "[`MultipartBodyOptions`](#multipartbodyoptions)",
            "`interface`",
            "Public",
            "Combined options interface merging BodyReaderOptions and MultipartOptions for readMultipartBody."
          ],
          [
            "[`MultipartData`](#multipartdata)",
            "`interface`",
            "Public",
            "Parsed multipart/form-data result containing frozen form fields and an array of MultipartFile objects."
          ],
          [
            "[`MultipartFile`](#multipartfile)",
            "`interface`",
            "Public",
            "Metadata and owned Buffer payload for an uploaded file part extracted from a multipart/form-data request."
          ],
          [
            "[`MultipartOptions`](#multipartoptions)",
            "`interface`",
            "Public",
            "Limits configuration for multipart parsing (field count, cumulative field bytes, individual file size, file count, and total body bytes)."
          ],
          [
            "[`NotFoundError`](#notfounderror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 404 Not Found."
          ],
          [
            "[`ParseBodyOptions`](#parsebodyoptions)",
            "`interface`",
            "Public",
            "Options extending BodyReaderOptions for parseRequestBody automatic content-type negotiation."
          ],
          [
            "[`ParsedMediaType`](#parsedmediatype)",
            "`interface`",
            "Public",
            "Structured representation of a parsed Content-Type header exposing essence, type, and lowercased parameters."
          ],
          [
            "[`parseMediaType`](#parsemediatype)",
            "`function`",
            "Public",
            "Parses an HTTP Content-Type header string into its lowercased media type essence and parameters."
          ],
          [
            "[`parseMultipartBuffer`](#parsemultipartbuffer)",
            "`function`",
            "Public",
            "Parses a buffered multipart/form-data payload into frozen fields and MultipartFile entries with strict limits and header sanitization."
          ],
          [
            "[`parseQueryString`](#parsequerystring)",
            "`function`",
            "Public",
            "Parses a URL query string into a frozen null-prototype dictionary with prototype-pollution protection."
          ],
          [
            "[`parseRequestBody`](#parserequestbody)",
            "`function`",
            "Public",
            "Automatically selects and runs the appropriate body parser based on the request's Content-Type header, returning any cached parsed body immediately."
          ],
          [
            "[`PayloadTooLargeError`](#payloadtoolargeerror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 413 Payload Too Large."
          ],
          [
            "[`ProblemDetails`](#problemdetails)",
            "`interface`",
            "Public",
            "RFC 7807 Problem Details JSON response schema produced by createHttpErrorHandler."
          ],
          [
            "[`readBodyBuffer`](#readbodybuffer)",
            "`function`",
            "Public",
            "Streams, size-limits, coalesces, and caches the raw request body into a single Node.js Buffer."
          ],
          [
            "[`readJsonBody`](#readjsonbody)",
            "`function`",
            "Public",
            "Reads, parses, prototype-sanitizes, and caches a JSON request body with single-consumption coalescing."
          ],
          [
            "[`readMultipartBody`](#readmultipartbody)",
            "`function`",
            "Public",
            "Validates multipart/form-data Content-Type and boundary, buffers up to the multipart byte limit, parses fields/files, and caches the result."
          ],
          [
            "[`readTextBody`](#readtextbody)",
            "`function`",
            "Public",
            "Reads the request body buffer and decodes it as text using an explicit encoding, Content-Type charset, or UTF-8 fallback."
          ],
          [
            "[`readUrlEncodedBody`](#readurlencodedbody)",
            "`function`",
            "Public",
            "Parses an application/x-www-form-urlencoded body into a frozen null-prototype dictionary with key-count and prototype-pollution guards."
          ],
          [
            "[`redirect`](#redirect)",
            "`function`",
            "Public",
            "Direct named alias export of redirectResponse."
          ],
          [
            "[`redirectResponse`](#redirectresponse)",
            "`function`",
            "Public",
            "Builds a frozen HTTP redirect response with a validated Location header, text fallback body, and redirect status code."
          ],
          [
            "[`RequestTimeoutError`](#requesttimeouterror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 408 Request Timeout."
          ],
          [
            "[`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)",
            "`function`",
            "Public",
            "Validates optional host and port inputs against defaults and returns a frozen HttpServerConfiguration."
          ],
          [
            "[`sanitizeFilename`](#sanitizefilename)",
            "`function`",
            "Public",
            "Sanitizes an uploaded multipart filename against control characters, path traversal separators, and leading dots."
          ],
          [
            "[`ServiceUnavailableError`](#serviceunavailableerror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 503 Service Unavailable with expose defaulted to false."
          ],
          [
            "[`setCachedBody`](#setcachedbody)",
            "`function`",
            "Internal / Plumbing",
            "Stores a parsed body value (and optional parser type tag) in the WeakMap cache associated with an HttpRequest."
          ],
          [
            "[`text`](#text)",
            "`function`",
            "Public",
            "Direct named alias export of textResponse."
          ],
          [
            "[`TextBodyOptions`](#textbodyoptions)",
            "`interface`",
            "Public",
            "Options extending BodyReaderOptions for readTextBody to force a BufferEncoding."
          ],
          [
            "[`textResponse`](#textresponse)",
            "`function`",
            "Public",
            "Builds a frozen HttpResponse with a plain-text string body and default UTF-8 text/plain Content-Type header."
          ],
          [
            "[`TooManyRequestsError`](#toomanyrequestserror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 429 Too Many Requests."
          ],
          [
            "[`UnauthorizedError`](#unauthorizederror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 401 Unauthorized."
          ],
          [
            "[`UnprocessableEntityError`](#unprocessableentityerror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 422 Unprocessable Entity."
          ],
          [
            "[`UnsupportedMediaTypeError`](#unsupportedmediatypeerror)",
            "`class`",
            "Public",
            "HttpError subclass representing HTTP 415 Unsupported Media Type."
          ],
          [
            "[`UrlEncodedBodyOptions`](#urlencodedbodyoptions)",
            "`interface`",
            "Public",
            "Options extending BodyReaderOptions for readUrlEncodedBody to cap maximum key-value pairs."
          ],
          [
            "[`validateMultipartBoundary`](#validatemultipartboundary)",
            "`function`",
            "Public",
            "Validates and trims a multipart Content-Type boundary parameter against RFC-compatible character and length rules."
          ]
        ]
      }
    },
    {
      "title": "`BadRequestError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { BadRequestError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 400 Bad Request.",
        "**Behavior & Lifecycle:** Sets statusCode=400; also thrown by body and multipart parsers on malformed payloads.",
        "**Returns:** BadRequestError instance with statusCode 400 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-1",
        "language": "typescript",
        "filename": "api-http-router-1.ts",
        "content": "export declare class BadRequestError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Bad Request')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_BAD_REQUEST')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-2",
        "language": "typescript",
        "filename": "api-http-router-2.ts",
        "content": "import { BadRequestError } from \"@rovixjs-internal/http\";\n\nfunction requirePositiveLimit(limit: number): number {\n  if (!Number.isInteger(limit) || limit <= 0) {\n    throw new BadRequestError(\"Query parameter 'limit' must be a positive integer.\");\n  }\n  return limit;\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`bodyParser`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { bodyParser } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Primary alias export for createBodyParserMiddleware.",
        "**Behavior & Lifecycle:** Identical reference to createBodyParserMiddleware.",
        "**Returns:** HttpMiddleware<TContext> function.",
        "**Errors & Edge Cases:** Propagates rejections from parseRequestBody."
      ],
      "code": {
        "id": "api-http-router-code-3",
        "language": "typescript",
        "filename": "api-http-router-3.ts",
        "content": "export declare const bodyParser: typeof createBodyParserMiddleware;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`BodyParserOptions`](#bodyparseroptions) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions)"
    },
    {
      "title": "`BodyParserOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { BodyParserOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options extending ParseBodyOptions for bodyParser/createBodyParserMiddleware adding a limit alias for maxBytes.",
        "**Behavior & Lifecycle:** limit takes precedence over maxBytes when passed to createBodyParserMiddleware.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-4",
        "language": "typescript",
        "filename": "api-http-router-4.ts",
        "content": "export interface BodyParserOptions extends ParseBodyOptions {\n    readonly limit?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`limit`",
            "Optional",
            "`number | undefined`",
            "Maximum request body size in bytes (alias of maxBytes; defaults to DEFAULT_MAX_BODY_BYTES)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`bodyParser`](#bodyparser) · [`ParseBodyOptions`](#parsebodyoptions)"
    },
    {
      "title": "`BodyReaderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { BodyReaderOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base options interface for body readers specifying the maximum permitted byte limit.",
        "**Behavior & Lifecycle:** Extended by JsonBodyOptions, TextBodyOptions, UrlEncodedBodyOptions, MultipartBodyOptions, and ParseBodyOptions.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-5",
        "language": "typescript",
        "filename": "api-http-router-5.ts",
        "content": "export interface BodyReaderOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`",
            "Maximum allowed request payload bytes before throwing PayloadTooLargeError (413)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)"
    },
    {
      "title": "`ComposedMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ComposedMiddleware } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiled async pipeline function produced by composeMiddleware that executes middleware and terminal handler for a context.",
        "**Behavior & Lifecycle:** Represents the precompiled entry point of a middleware chain.",
        "**Returns:** Promise<TResult>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-6",
        "language": "typescript",
        "filename": "api-http-router-6.ts",
        "content": "export type ComposedMiddleware<TContext, TResult = HttpResponse> = (context: TContext) => Promise<TResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`composeMiddleware`](#composemiddleware) · [`HttpMiddleware`](#httpmiddleware)"
    },
    {
      "title": "`composeMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { composeMiddleware } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiles an ordered array of middleware and a terminal function into a single async pipeline with guarded next() continuations.",
        "**Behavior & Lifecycle:** Composes right-to-left once at setup; tracks per-invocation 'active' and 'called' flags, resetting active=false in finally.",
        "**Returns:** ComposedMiddleware<TContext, TResult> async function.",
        "**Errors & Edge Cases:** Invoking next() after completion rejects with MiddlewareContinuationError('inactive'); invoking next() twice rejects with MiddlewareContinuationError('repeated')."
      ],
      "code": {
        "id": "api-http-router-code-7",
        "language": "typescript",
        "filename": "api-http-router-7.ts",
        "content": "export declare function composeMiddleware<TContext, TResult = HttpResponse>(middleware: readonly HttpMiddleware<TContext, TResult>[], terminal: (context: TContext) => Promise<TResult> | TResult): ComposedMiddleware<TContext, TResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`middleware`",
            "Required",
            "`readonly HttpMiddleware<TContext, TResult>[]`",
            "Readonly array of HttpMiddleware functions (undefined elements are skipped)."
          ],
          [
            "`terminal`",
            "Required",
            "`(context: TContext) => Promise<TResult> | TResult`",
            "Terminal handler function invoked after all middleware call next()."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-8",
        "language": "typescript",
        "filename": "api-http-router-8.ts",
        "content": "import { composeMiddleware, jsonResponse, type HttpMiddleware } from \"@rovixjs-internal/http\";\n\nconst addHeader: HttpMiddleware<{ readonly path: string }> = async (_ctx, next) => {\n  const res = await next();\n  return { ...res, headers: { ...(res.headers ?? {}), \"x-composed\": \"1\" } };\n};\nconst pipeline = composeMiddleware([addHeader], (ctx) => jsonResponse({ path: ctx.path }));\nconst out = await pipeline({ path: \"/ping\" });\nconsole.log(out.statusCode);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`MiddlewareNext`](#middlewarenext) · [`ComposedMiddleware`](#composedmiddleware) · [`MiddlewareContinuationError`](#middlewarecontinuationerror)"
    },
    {
      "title": "`ConflictError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ConflictError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 409 Conflict.",
        "**Behavior & Lifecycle:** Sets statusCode=409.",
        "**Returns:** ConflictError instance with statusCode 409 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-9",
        "language": "typescript",
        "filename": "api-http-router-9.ts",
        "content": "export declare class ConflictError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Conflict')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_CONFLICT')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-10",
        "language": "typescript",
        "filename": "api-http-router-10.ts",
        "content": "import { ConflictError } from \"@rovixjs-internal/http\";\n\nfunction assertEmailAvailable(taken: boolean, email: string): void {\n  if (taken) {\n    throw new ConflictError(`Email \"${email}\" is already registered.`, { code: \"EMAIL_TAKEN\" });\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`createBodyParserMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createBodyParserMiddleware } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates an HttpMiddleware that automatically parses non-GET/HEAD/OPTIONS request bodies and assigns context.body before calling next().",
        "**Behavior & Lifecycle:** Skips parsing for GET, HEAD, OPTIONS, or requests lacking content-length, transfer-encoding, and content-type headers; otherwise sets context.body = await parseRequestBody(context.request, opts) and calls next().",
        "**Returns:** HttpMiddleware<TContext> function.",
        "**Errors & Edge Cases:** Propagates rejections from parseRequestBody."
      ],
      "code": {
        "id": "api-http-router-code-11",
        "language": "typescript",
        "filename": "api-http-router-11.ts",
        "content": "export declare function createBodyParserMiddleware<TContext extends {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n} = {\n    body?: unknown;\n    readonly method?: string;\n    readonly request: HttpRequest;\n}>(options?: BodyParserOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`BodyParserOptions`",
            "Optional BodyParserOptions (maxBytes resolves to options.limit ?? options.maxBytes)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-12",
        "language": "typescript",
        "filename": "api-http-router-12.ts",
        "content": "import { createBodyParserMiddleware, type HttpRequest } from \"@rovixjs-internal/http\";\n\nconst parser = createBodyParserMiddleware<{ body?: unknown; readonly method: string; readonly request: HttpRequest }>({\n  maxBytes: 262_144,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`bodyParser`](#bodyparser) · [`BodyParserOptions`](#bodyparseroptions) · [`parseRequestBody`](#parserequestbody)"
    },
    {
      "title": "`createHttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createHttpErrorHandler } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates an HttpErrorHandler that formats thrown errors into RFC 7807 application/problem+json HttpResponse objects.",
        "**Behavior & Lifecycle:** Resolves correlationId from correlationIdHeader, then x-request-id, then randomUUID(). Handles HttpError (preserving headers and array 'issues' as invalidParams), SyntaxError (400), and plain objects with numeric statusCode/status in 400..599; masks detail/title and omits stack/diagnostics in production for >= 500. Invokes logger in try/catch.",
        "**Returns:** HttpErrorHandler<TRequest> synchronous handler returning a frozen HttpResponse.",
        "**Errors & Edge Cases:** Never throws; if JSON.stringify(problem) fails (e.g. cyclic invalidParams), falls back to a minimal 500 JSON payload."
      ],
      "code": {
        "id": "api-http-router-code-13",
        "language": "typescript",
        "filename": "api-http-router-13.ts",
        "content": "export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CreateHttpErrorHandlerOptions`",
            "Optional CreateHttpErrorHandlerOptions (defaults: correlationIdHeader='x-correlation-id', defaultErrorMessage='An unexpected error occurred.', environment inferred from NODE_ENV)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-14",
        "language": "typescript",
        "filename": "api-http-router-14.ts",
        "content": "import { Readable } from \"node:stream\";\nimport { createHttpErrorHandler, NotFoundError } from \"@rovixjs-internal/http\";\n\nconst handleError = createHttpErrorHandler({ environment: \"production\" });\nconst response = await handleError(new NotFoundError(\"Order not found.\"), {\n  body: Readable.from([]),\n  headers: {},\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/orders/missing\",\n});\nconsole.log(response.statusCode, response.headers?.[\"content-type\"]);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpErrorHandler`](#httperrorhandler) · [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) · [`ProblemDetails`](#problemdetails) · [`HttpError`](#httperror)"
    },
    {
      "title": "`CreateHttpErrorHandlerOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CreateHttpErrorHandlerOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createHttpErrorHandler controlling correlation header, default message, headers, environment, and logger hook.",
        "**Behavior & Lifecycle:** All fields optional; environment falls back to NODE_ENV === 'production' check.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-15",
        "language": "typescript",
        "filename": "api-http-router-15.ts",
        "content": "export interface CreateHttpErrorHandlerOptions {\n    readonly correlationIdHeader?: string | undefined;\n    readonly defaultErrorMessage?: string | undefined;\n    readonly defaultHeaders?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly environment?: \"development\" | \"production\" | \"test\" | undefined;\n    readonly logger?: ((event: ErrorLogEvent) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`correlationIdHeader`",
            "Optional",
            "`string | undefined`",
            "Incoming header name read to preserve request correlation IDs (default \"x-correlation-id\")."
          ],
          [
            "`defaultErrorMessage`",
            "Optional",
            "`string | undefined`",
            "Fallback client detail message used for redacted 5xx errors in production."
          ],
          [
            "`defaultHeaders`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`",
            "Extra response headers merged onto emitted Problem Details responses."
          ],
          [
            "`environment`",
            "Optional",
            "`\"development\" | \"production\" | \"test\" | undefined`",
            "Runtime mode (\"development\" | \"production\" | \"test\"); \"production\" hides non-exposed 5xx stacks and diagnostics."
          ],
          [
            "`logger`",
            "Optional",
            "`((event: ErrorLogEvent) => void) | undefined`",
            "Callback receiving ErrorLogEvent records for 5xx or internal request failures."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`ErrorLogEvent`](#errorlogevent)"
    },
    {
      "title": "`DEFAULT_MAX_BODY_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_BODY_BYTES } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum request body byte limit (1,048,576 bytes / 1 MB) enforced by readBodyBuffer.",
        "**Behavior & Lifecycle:** Applied whenever maxBytes is not explicitly provided to readBodyBuffer or non-multipart readers.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-16",
        "language": "typescript",
        "filename": "api-http-router-16.ts",
        "content": "export declare const DEFAULT_MAX_BODY_BYTES = 1048576;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)"
    },
    {
      "title": "`DEFAULT_MAX_FIELDS`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_FIELDS } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum number of non-file multipart form fields (1000).",
        "**Behavior & Lifecycle:** Used when MultipartOptions.maxFields is omitted.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-17",
        "language": "typescript",
        "filename": "api-http-router-17.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS = 1000;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)"
    },
    {
      "title": "`DEFAULT_MAX_FIELDS_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_FIELDS_SIZE } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum cumulative byte size (1,048,576 bytes / 1 MB) across all non-file multipart form fields.",
        "**Behavior & Lifecycle:** Used when MultipartOptions.maxFieldsSize is omitted.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-18",
        "language": "typescript",
        "filename": "api-http-router-18.ts",
        "content": "export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)"
    },
    {
      "title": "`DEFAULT_MAX_FILE_SIZE`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_FILE_SIZE } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum byte size (10,485,760 bytes / 10 MB) per uploaded multipart file part.",
        "**Behavior & Lifecycle:** Used when MultipartOptions.maxFileSize is omitted.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-19",
        "language": "typescript",
        "filename": "api-http-router-19.ts",
        "content": "export declare const DEFAULT_MAX_FILE_SIZE = 10485760;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)"
    },
    {
      "title": "`DEFAULT_MAX_FILES`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_FILES } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum number of uploaded file parts (10) in a multipart payload.",
        "**Behavior & Lifecycle:** Used when MultipartOptions.maxFiles is omitted.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-20",
        "language": "typescript",
        "filename": "api-http-router-20.ts",
        "content": "export declare const DEFAULT_MAX_FILES = 10;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)"
    },
    {
      "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DEFAULT_MAX_MULTIPART_BYTES } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum total byte size (10,485,760 bytes / 10 MB) for multipart request bodies.",
        "**Behavior & Lifecycle:** Used as fallback maxTotalBytes in readMultipartBody when neither maxTotalBytes nor maxBytes is specified.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-21",
        "language": "typescript",
        "filename": "api-http-router-21.ts",
        "content": "export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)"
    },
    {
      "title": "`defaultHttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defaultHttpServerConfiguration } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Frozen default HTTP server configuration targeting loopback host '127.0.0.1' and port 3000.",
        "**Behavior & Lifecycle:** Object.freeze({ host: '127.0.0.1', port: 3000 }); used as fallback in resolveHttpServerConfiguration.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-22",
        "language": "typescript",
        "filename": "api-http-router-22.ts",
        "content": "export declare const defaultHttpServerConfiguration: HttpServerConfiguration;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerConfiguration`](#httpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)"
    },
    {
      "title": "`empty`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { empty } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Direct named alias export of emptyResponse.",
        "**Behavior & Lifecycle:** Identical reference to emptyResponse.",
        "**Returns:** Frozen bodyless HttpResponse.",
        "**Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values."
      ],
      "code": {
        "id": "api-http-router-code-23",
        "language": "typescript",
        "filename": "api-http-router-23.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults to 204)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-24",
        "language": "typescript",
        "filename": "api-http-router-24.ts",
        "content": "import { empty } from \"@rovixjs-internal/http\";\n\nconst res = empty(204);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`emptyResponse`](#emptyresponse) · [`HttpResponse`](#httpresponse)"
    },
    {
      "title": "`emptyResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { emptyResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a frozen bodyless HttpResponse defaulting to status 204 No Content.",
        "**Behavior & Lifecycle:** Only creates a frozen null-prototype headers object when custom headers are provided.",
        "**Returns:** Frozen HttpResponse without body, and with headers omitted unless init.headers is provided.",
        "**Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF."
      ],
      "code": {
        "id": "api-http-router-code-25",
        "language": "typescript",
        "filename": "api-http-router-25.ts",
        "content": "export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 204)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`empty`](#empty) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`ErrorLogEvent`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ErrorLogEvent } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structured error log payload passed to the logger callback configured in createHttpErrorHandler.",
        "**Behavior & Lifecycle:** Includes correlationId, raw error, level ('error' for >= 500, 'warn' for < 500), message, and request.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-26",
        "language": "typescript",
        "filename": "api-http-router-26.ts",
        "content": "export interface ErrorLogEvent {\n    readonly correlationId: string;\n    readonly error: unknown;\n    readonly level: \"error\" | \"warn\";\n    readonly message: string;\n    readonly request: HttpRequest;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`correlationId`",
            "Required",
            "`string`",
            "Resolved correlation identifier included in both logs and Problem Details responses."
          ],
          [
            "`error`",
            "Required",
            "`unknown`",
            "Original thrown error or rejection value captured during request dispatch."
          ],
          [
            "`level`",
            "Required",
            "`\"error\" | \"warn\"`",
            "Severity assigned by error handler (\"error\" for 5xx/unknown, \"warn\" for handled 4xx where logged)."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message string safe for internal server logs."
          ],
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "Incoming HttpRequest triggering the failed request."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`ForbiddenError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ForbiddenError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 403 Forbidden.",
        "**Behavior & Lifecycle:** Sets statusCode=403.",
        "**Returns:** ForbiddenError instance with statusCode 403 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-27",
        "language": "typescript",
        "filename": "api-http-router-27.ts",
        "content": "export declare class ForbiddenError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Forbidden')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_FORBIDDEN')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`getCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getCachedBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Retrieves any previously parsed body stored for an HttpRequest in the internal WeakMap cache.",
        "**Behavior & Lifecycle:** Performs a non-allocating WeakMap lookup; does not consume the request stream.",
        "**Returns:** Cached parsed body value, or undefined if not yet parsed/set.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-28",
        "language": "typescript",
        "filename": "api-http-router-28.ts",
        "content": "export declare function getCachedBody(request: HttpRequest): unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest instance used as the WeakMap key."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`setCachedBody`](#setcachedbody) · [`parseRequestBody`](#parserequestbody) · [`DefaultHandlerContext`](#defaulthandlercontext)"
    },
    {
      "title": "`getStatusTitle`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getStatusTitle } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves a canonical HTTP reason phrase for common 4xx and 5xx status codes with 400/500 fallbacks.",
        "**Behavior & Lifecycle:** Covers 31 standard error status codes (400..451, 500..505).",
        "**Returns:** Standard title string from lookup table, or 'Internal Server Error' for >= 500 else 'Bad Request'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-29",
        "language": "typescript",
        "filename": "api-http-router-29.ts",
        "content": "export declare function getStatusTitle(statusCode: number): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`statusCode`",
            "Required",
            "`number`",
            "Numeric HTTP status code."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`html`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { html } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Direct named alias export of htmlResponse.",
        "**Behavior & Lifecycle:** Identical reference to htmlResponse.",
        "**Returns:** Frozen HTML HttpResponse.",
        "**Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values."
      ],
      "code": {
        "id": "api-http-router-code-30",
        "language": "typescript",
        "filename": "api-http-router-30.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`",
            "HTML string body."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-31",
        "language": "typescript",
        "filename": "api-http-router-31.ts",
        "content": "import { html } from \"@rovixjs-internal/http\";\n\nconst res = html(\"<h1>RovixJS Service</h1>\", 200);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`htmlResponse`](#htmlresponse) · [`HttpResponse`](#httpresponse)"
    },
    {
      "title": "`htmlResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { htmlResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a frozen HttpResponse with an HTML string body and default UTF-8 text/html Content-Type header.",
        "**Behavior & Lifecycle:** Sets default content-type to 'text/html; charset=utf-8' and merges validated custom init.headers.",
        "**Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.",
        "**Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF."
      ],
      "code": {
        "id": "api-http-router-code-32",
        "language": "typescript",
        "filename": "api-http-router-32.ts",
        "content": "export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`",
            "HTML string payload for the response body."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`html`](#html) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`HttpAdapterError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpAdapterError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base error class for HTTP adapter configuration, lifecycle state, startup, shutdown, and response validation errors.",
        "**Behavior & Lifecycle:** Sets this.name to new.target.name and exposes readonly code.",
        "**Returns:** HttpAdapterError instance extending Error.",
        "**Errors & Edge Cases:** Base class for adapter-layer errors."
      ],
      "code": {
        "id": "api-http-router-code-33",
        "language": "typescript",
        "filename": "api-http-router-33.ts",
        "content": "export declare class HttpAdapterError extends Error {\n    readonly code: string;\n    constructor(code: string, message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "Required",
            "`string`",
            "Stable ROVIX_HTTP_* error code string."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Human-readable error message."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional underlying cause passed to Error options when defined."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Stable ROVIX_HTTP_* error code string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerConfigurationError`](#httpserverconfigurationerror) · [`HttpServerStateError`](#httpserverstateerror) · [`HttpServerStartupError`](#httpserverstartuperror) · [`HttpServerShutdownError`](#httpservershutdownerror) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`HttpError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base HTTP error class carrying statusCode, stable code, expose flag, Problem Details title, and optional headers.",
        "**Behavior & Lifecycle:** Provides chainable withHeaders(newHeaders) which merges into a frozen headers record on the instance and returns this.",
        "**Returns:** HttpError instance extending Error.",
        "**Errors & Edge Cases:** Consumed by createHttpErrorHandler to emit RFC 7807 Problem Details."
      ],
      "code": {
        "id": "api-http-router-code-34",
        "language": "typescript",
        "filename": "api-http-router-34.ts",
        "content": "export declare class HttpError extends Error {\n    readonly code: string;\n    readonly expose: boolean;\n    headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly statusCode: number;\n    readonly title: string;\n    constructor(statusCode: number, message?: string, options?: HttpErrorOptions);\n    withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`statusCode`",
            "Required",
            "`number`",
            "HTTP status code (e.g. 400, 500)."
          ],
          [
            "`message`",
            "Optional",
            "`string`",
            "Optional error message (defaults to getStatusTitle(statusCode))."
          ],
          [
            "`options`",
            "Optional",
            "`HttpErrorOptions`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_<statusCode>', expose defaults to statusCode < 500, title defaults to getStatusTitle(statusCode))."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Stable uppercase RovixJS or domain error code (for example ROVIX_HTTP_BAD_REQUEST)."
          ],
          [
            "`expose`",
            "readonly property (required)",
            "`boolean`",
            "Controls whether message and diagnostic details are exposed to clients in production."
          ],
          [
            "`headers`",
            "property (optional)",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`",
            "Optional HTTP headers merged into the Problem Details response."
          ],
          [
            "`statusCode`",
            "readonly property (required)",
            "`number`",
            "HTTP status code (e.g. 400, 500)."
          ],
          [
            "`title`",
            "readonly property (required)",
            "`string`",
            "Standard short RFC 7807 summary title for the HTTP status code."
          ],
          [
            "`withHeaders`",
            "method",
            "`withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this`",
            "Returns a new HttpError clone (or mutates safe clone headers) carrying additional response headers."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-35",
        "language": "typescript",
        "filename": "api-http-router-35.ts",
        "content": "import { HttpError } from \"@rovixjs-internal/http\";\n\nconst err = new HttpError(402, \"Account balance insufficient\", {\n  code: \"PAYMENT_REQUIRED\",\n  expose: true,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpErrorOptions`](#httperroroptions) · [`createHttpErrorHandler`](#createhttperrorhandler) · [`getStatusTitle`](#getstatustitle)"
    },
    {
      "title": "`HttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpErrorHandler } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Function type for translating a thrown error cause and request into an HttpResponse.",
        "**Behavior & Lifecycle:** Returned by createHttpErrorHandler and accepted by NodeHttpServerOptions.handleRequestError.",
        "**Returns:** HttpResponse or Promise<HttpResponse>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-36",
        "language": "typescript",
        "filename": "api-http-router-36.ts",
        "content": "export type HttpErrorHandler<TRequest extends HttpRequest = HttpRequest> = (cause: unknown, request: TRequest) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`NodeHttpErrorHandler`](#nodehttperrorhandler)"
    },
    {
      "title": "`HttpErrorOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpErrorOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options object for customizing HttpError cause, machine code, exposure flag, response headers, and Problem Details title.",
        "**Behavior & Lifecycle:** Accepted by HttpError constructor and narrowed variants by subclasses.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-37",
        "language": "typescript",
        "filename": "api-http-router-37.ts",
        "content": "export interface HttpErrorOptions {\n    readonly cause?: unknown;\n    readonly code?: string | undefined;\n    readonly expose?: boolean | undefined;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n    readonly title?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Underlying Error or unknown cause preserved on Error.cause for logging."
          ],
          [
            "`code`",
            "Optional",
            "`string | undefined`",
            "Application-specific error code surfaced in RFC 7807 ProblemDetails.code."
          ],
          [
            "`expose`",
            "Optional",
            "`boolean | undefined`",
            "Override whether details are exposed in production responses."
          ],
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | undefined`",
            "Custom HTTP response headers (validated against CRLF injection)."
          ],
          [
            "`title`",
            "Optional",
            "`string | undefined`",
            "Custom RFC 7807 title overriding getStatusTitle(statusCode)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`HttpHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpHandler } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Function type for a transport-neutral request handler taking an HttpRequest and returning an HttpResponse synchronously or asynchronously.",
        "**Behavior & Lifecycle:** Implemented by HttpRouter.handle and NodeHttpServerOptions.handler.",
        "**Returns:** HttpResponse or Promise<HttpResponse>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-38",
        "language": "typescript",
        "filename": "api-http-router-38.ts",
        "content": "export type HttpHandler<TRequest extends HttpRequest = HttpRequest> = (request: TRequest) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpRequest`](#httprequest) · [`HttpResponse`](#httpresponse) · [`HttpErrorHandler`](#httperrorhandler)"
    },
    {
      "title": "`HttpMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpMiddleware } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Function type for onion-style middleware receiving a context and a guarded next() continuation.",
        "**Behavior & Lifecycle:** Can short-circuit by returning a result without calling next(), or wrap downstream work via await next().",
        "**Returns:** Promise<TResult> | TResult (defaults TResult to HttpResponse).",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-39",
        "language": "typescript",
        "filename": "api-http-router-39.ts",
        "content": "export type HttpMiddleware<TContext, TResult = HttpResponse> = (context: TContext, next: MiddlewareNext<TResult>) => Promise<TResult> | TResult;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`composeMiddleware`](#composemiddleware) · [`MiddlewareNext`](#middlewarenext) · [`ComposedMiddleware`](#composedmiddleware)"
    },
    {
      "title": "`HttpRequest`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpRequest } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Transport-neutral read-only HTTP request contract exposing a streaming body, headers, method, abort signal, and URL.",
        "**Behavior & Lifecycle:** Models body as AsyncIterable<Uint8Array> and cancellation via AbortSignal without importing node:http types.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-40",
        "language": "typescript",
        "filename": "api-http-router-40.ts",
        "content": "export interface HttpRequest {\n    readonly body: AsyncIterable<Uint8Array>;\n    readonly headers: Readonly<Record<string, HttpRequestHeaderValue>>;\n    readonly method: string;\n    readonly signal: AbortSignal;\n    readonly url: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`body`",
            "Required",
            "`AsyncIterable<Uint8Array>`",
            "Readable byte-chunk stream implementing AsyncIterable<Uint8Array>."
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, HttpRequestHeaderValue>>`",
            "Normalized request headers dictionary mapped by lowercase header name."
          ],
          [
            "`method`",
            "Required",
            "`string`",
            "HTTP method verb string (GET, POST, PUT, DELETE, etc.)."
          ],
          [
            "`signal`",
            "Required",
            "`AbortSignal`",
            "AbortSignal aborted when client closes or request times out."
          ],
          [
            "`url`",
            "Required",
            "`string`",
            "Raw request URL target string including pathname and query string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpHandler`](#httphandler) · [`NodeHttpRequest`](#nodehttprequest)"
    },
    {
      "title": "`HttpRequestHeaderValue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpRequestHeaderValue } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias representing an incoming HTTP request header value as a single string, readonly string array, or undefined.",
        "**Behavior & Lifecycle:** Used as the value type of HttpRequest.headers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-41",
        "language": "typescript",
        "filename": "api-http-router-41.ts",
        "content": "export type HttpRequestHeaderValue = string | readonly string[] | undefined;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpRequest`](#httprequest) · [`HttpResponseHeaderValue`](#httpresponseheadervalue)"
    },
    {
      "title": "`HttpResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Merged TypeScript interface (statusCode, optional headers, optional string or Uint8Array body) and frozen companion factory namespace (empty, html, json, redirect, text).",
        "**Behavior & Lifecycle:** Interface defines the transport-neutral response shape; runtime object is Object.freeze({ empty, html, json, redirect, text }).",
        "**Errors & Edge Cases:** Companion builders inherit validation errors from their underlying *Response functions (e.g. HttpResponseError)."
      ],
      "code": {
        "id": "api-http-router-code-42",
        "language": "typescript",
        "filename": "api-http-router-42.ts",
        "content": "export interface HttpResponse {\n    readonly body?: string | Uint8Array;\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>>;\n    readonly statusCode: number;\n}\nexport declare const HttpResponse: Readonly<{\n    empty: typeof emptyResponse;\n    html: typeof htmlResponse;\n    json: typeof jsonResponse;\n    redirect: typeof redirectResponse;\n    text: typeof textResponse;\n}>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponseInit`](#httpresponseinit) · [`jsonResponse`](#jsonresponse) · [`textResponse`](#textresponse) · [`htmlResponse`](#htmlresponse) · [`emptyResponse`](#emptyresponse) · [`redirectResponse`](#redirectresponse)"
    },
    {
      "title": "`HttpResponseError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpResponseError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapter error thrown when constructing or writing an invalid HTTP response (header CRLF injection, invalid redirect, or invalid statusCode).",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_RESPONSE_INVALID'.",
        "**Returns:** HttpResponseError instance extending HttpAdapterError.",
        "**Errors & Edge Cases:** Thrown by response builders on CR/LF in headers or invalid redirect location/status, and by Node response writer on statusCode outside 100..999."
      ],
      "code": {
        "id": "api-http-router-code-43",
        "language": "typescript",
        "filename": "api-http-router-43.ts",
        "content": "export declare class HttpResponseError extends HttpAdapterError {\n    constructor(message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Validation failure message."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`redirectResponse`](#redirectresponse) · [`jsonResponse`](#jsonresponse)"
    },
    {
      "title": "`HttpResponseHeaderValue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpResponseHeaderValue } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias representing an outgoing HTTP response header value as a number, string, or readonly string array.",
        "**Behavior & Lifecycle:** Used in HttpResponse.headers, HttpResponseInit.headers, and HttpError.headers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-44",
        "language": "typescript",
        "filename": "api-http-router-44.ts",
        "content": "export type HttpResponseHeaderValue = number | string | readonly string[];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpResponseInit`](#httpresponseinit) · [`HttpError`](#httperror)"
    },
    {
      "title": "`HttpResponseInit`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpResponseInit } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional configuration object passed to response builder helpers to override statusCode and custom headers.",
        "**Behavior & Lifecycle:** Supports both readonly and mutable header record types; each field is optional.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-45",
        "language": "typescript",
        "filename": "api-http-router-45.ts",
        "content": "export interface HttpResponseInit {\n    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;\n    readonly statusCode?: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`headers`",
            "Optional",
            "`Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>`",
            "Custom HTTP response headers validated against CR/LF header injection."
          ],
          [
            "`statusCode`",
            "Optional",
            "`number`",
            "HTTP numeric status code (defaults vary per helper, typically 200 or 204)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpResponseHeaderValue`](#httpresponseheadervalue)"
    },
    {
      "title": "`HttpServerAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpServerAdapter } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Transport-agnostic server adapter interface for observing address, configuration, and state and controlling listen/close lifecycle.",
        "**Behavior & Lifecycle:** Implemented by NodeHttpServerAdapter in @rovixjs-internal/node.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-46",
        "language": "typescript",
        "filename": "api-http-router-46.ts",
        "content": "export interface HttpServerAdapter {\n    readonly address: HttpServerAddress | undefined;\n    readonly configuration: HttpServerConfiguration;\n    readonly state: HttpServerState;\n    close(signal?: AbortSignal): Promise<void>;\n    listen(): Promise<HttpServerAddress>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`address`",
            "Required",
            "`HttpServerAddress | undefined`",
            "Bound HttpServerAddress (host, port, family) once listening, or undefined."
          ],
          [
            "`configuration`",
            "Required",
            "`HttpServerConfiguration`",
            "Resolved HttpServerConfiguration host and port settings."
          ],
          [
            "`state`",
            "Required",
            "`HttpServerState`",
            "Server lifecycle state (idle | starting | listening | closing | closed | failed)."
          ],
          [
            "`close`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void>`",
            "Gracefully drains active connections and closes the underlying transport server."
          ],
          [
            "`listen`",
            "Required",
            "`() => Promise<HttpServerAddress>`",
            "Starts accepting connections and resolves with the bound HttpServerAddress."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerState`](#httpserverstate) · [`HttpServerAddress`](#httpserveraddress) · [`HttpServerConfiguration`](#httpserverconfiguration) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)"
    },
    {
      "title": "`HttpServerAddress`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpServerAddress } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolved bound TCP socket address interface exposing family, host, and port.",
        "**Behavior & Lifecycle:** Resolved asynchronously by HttpServerAdapter.listen() and exposed on HttpServerAdapter.address.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-47",
        "language": "typescript",
        "filename": "api-http-router-47.ts",
        "content": "export interface HttpServerAddress {\n    readonly family: string;\n    readonly host: string;\n    readonly port: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`family`",
            "Required",
            "`string`",
            "Socket address family reported by OS (for example \"IPv4\" or \"IPv6\")."
          ],
          [
            "`host`",
            "Required",
            "`string`",
            "Resolved bound IP address or hostname string."
          ],
          [
            "`port`",
            "Required",
            "`number`",
            "Actual bound TCP port number (useful when passing 0 for ephemeral allocation)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)"
    },
    {
      "title": "`HttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpServerConfiguration } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolved, non-optional server bind configuration interface containing host and port.",
        "**Behavior & Lifecycle:** Returned as a frozen object by resolveHttpServerConfiguration and exposed on HttpServerAdapter.configuration.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-48",
        "language": "typescript",
        "filename": "api-http-router-48.ts",
        "content": "export interface HttpServerConfiguration {\n    readonly host: string;\n    readonly port: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`host`",
            "Required",
            "`string`",
            "Hostname or IP interface string the server binds to."
          ],
          [
            "`port`",
            "Required",
            "`number`",
            "TCP port number configured for the HTTP server."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerConfigurationInput`](#httpserverconfigurationinput) · [`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)"
    },
    {
      "title": "`HttpServerConfigurationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpServerConfigurationError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapter error thrown when resolved host or port server configuration fails validation.",
        "**Behavior & Lifecycle:** Always sets code to 'ROVIX_HTTP_CONFIGURATION_INVALID'.",
        "**Returns:** HttpServerConfigurationError instance extending HttpAdapterError.",
        "**Errors & Edge Cases:** Thrown synchronously by resolveHttpServerConfiguration and adapter construction/listen overrides."
      ],
      "code": {
        "id": "api-http-router-code-49",
        "language": "typescript",
        "filename": "api-http-router-49.ts",
        "content": "export declare class HttpServerConfigurationError extends HttpAdapterError {\n    constructor(option: \"host\" | \"port\", message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`option`",
            "Required",
            "`\"host\" | \"port\"`",
            "'host' or 'port' indicating the invalid option."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Validation failure reason appended to 'HTTP <option> <message>.'."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)"
    },
    {
      "title": "`HttpServerConfigurationInput`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpServerConfigurationInput } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional input configuration interface for specifying server host and port.",
        "**Behavior & Lifecycle:** Passed to resolveHttpServerConfiguration, NodeHttpServerOptions, and NodeHttpServerAdapter.listen.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-50",
        "language": "typescript",
        "filename": "api-http-router-50.ts",
        "content": "export interface HttpServerConfigurationInput {\n    readonly host?: string;\n    readonly port?: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`host`",
            "Optional",
            "`string`",
            "Optional bind interface overriding default \"127.0.0.1\"."
          ],
          [
            "`port`",
            "Optional",
            "`number`",
            "Optional TCP port overriding default 3000 (pass 0 for OS ephemeral port)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerConfiguration`](#httpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)"
    },
    {
      "title": "`HttpServerShutdownError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpServerShutdownError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapter error wrapping failures encountered while closing the HTTP server.",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_SERVER_SHUTDOWN_FAILED', message 'HTTP server shutdown failed.', and preserves cause.",
        "**Returns:** HttpServerShutdownError instance extending HttpAdapterError.",
        "**Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.close() if native server.close() reports an error."
      ],
      "code": {
        "id": "api-http-router-code-51",
        "language": "typescript",
        "filename": "api-http-router-51.ts",
        "content": "export declare class HttpServerShutdownError extends HttpAdapterError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`",
            "Underlying shutdown error passed from server.close()."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`createNodeHttpServer`](#createnodehttpserver)"
    },
    {
      "title": "`HttpServerStartupError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpServerStartupError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapter error wrapping failures encountered while binding and starting the HTTP server.",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_SERVER_STARTUP_FAILED', message 'HTTP server startup failed.', and preserves cause.",
        "**Returns:** HttpServerStartupError instance extending HttpAdapterError.",
        "**Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.listen() when socket bind/listen fails or address is non-TCP."
      ],
      "code": {
        "id": "api-http-router-code-52",
        "language": "typescript",
        "filename": "api-http-router-52.ts",
        "content": "export declare class HttpServerStartupError extends HttpAdapterError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`",
            "Underlying startup failure (e.g. EADDRINUSE error)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`createNodeHttpServer`](#createnodehttpserver)"
    },
    {
      "title": "`HttpServerState`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpServerState } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** String literal union representing the six lifecycle states of an HttpServerAdapter: 'idle' | 'starting' | 'listening' | 'closing' | 'closed' | 'failed'.",
        "**Behavior & Lifecycle:** Tracks server readiness and prevents invalid state transitions.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-53",
        "language": "typescript",
        "filename": "api-http-router-53.ts",
        "content": "export type HttpServerState = \"idle\" | \"starting\" | \"listening\" | \"closing\" | \"closed\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`HttpServerStateError`](#httpserverstateerror)"
    },
    {
      "title": "`HttpServerStateError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { HttpServerStateError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapter error thrown when an operation is attempted while the HTTP server is in an incompatible HttpServerState.",
        "**Behavior & Lifecycle:** Always sets code to 'ROVIX_HTTP_INVALID_SERVER_STATE' with message 'Cannot <operation> the HTTP server while it is <state>.'.",
        "**Returns:** HttpServerStateError instance extending HttpAdapterError.",
        "**Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.listen() when state is not 'idle' and no active listenPromise exists."
      ],
      "code": {
        "id": "api-http-router-code-54",
        "language": "typescript",
        "filename": "api-http-router-54.ts",
        "content": "export declare class HttpServerStateError extends HttpAdapterError {\n    constructor(operation: string, state: HttpServerState);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`operation`",
            "Required",
            "`string`",
            "Attempted operation label (e.g. 'start')."
          ],
          [
            "`state`",
            "Required",
            "`HttpServerState`",
            "Current HttpServerState."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`HttpServerState`](#httpserverstate)"
    },
    {
      "title": "`InternalServerError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { InternalServerError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 500 Internal Server Error with expose defaulted to false.",
        "**Behavior & Lifecycle:** Sets expose=false before spreading options so explicit options.expose can override.",
        "**Returns:** InternalServerError instance with statusCode 500.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-55",
        "language": "typescript",
        "filename": "api-http-router-55.ts",
        "content": "export declare class InternalServerError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Internal Server Error')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_INTERNAL_SERVER_ERROR'; expose defaults to false unless overridden in options)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`isJsonMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isJsonMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a lowercased media type essence represents JSON ('application/json' or '+json' structured suffix).",
        "**Behavior & Lifecycle:** Expects an already-lowercased essence such as ParsedMediaType.essence.",
        "**Returns:** Boolean true for 'application/json' or essence ending with '+json'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-56",
        "language": "typescript",
        "filename": "api-http-router-56.ts",
        "content": "export declare function isJsonMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`",
            "Lowercased media type essence string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readJsonBody`](#readjsonbody) · [`parseRequestBody`](#parserequestbody)"
    },
    {
      "title": "`isMultipartMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isMultipartMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a lowercased media type essence equals 'multipart/form-data'.",
        "**Behavior & Lifecycle:** Exact string comparison against lowercased essence.",
        "**Returns:** Boolean true when essence === 'multipart/form-data'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-57",
        "language": "typescript",
        "filename": "api-http-router-57.ts",
        "content": "export declare function isMultipartMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`",
            "Lowercased media type essence string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readMultipartBody`](#readmultipartbody) · [`parseRequestBody`](#parserequestbody)"
    },
    {
      "title": "`isTextMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isTextMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a lowercased media type essence belongs to the 'text/*' family.",
        "**Behavior & Lifecycle:** Prefix check against lowercased essence.",
        "**Returns:** Boolean true when essence starts with 'text/'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-58",
        "language": "typescript",
        "filename": "api-http-router-58.ts",
        "content": "export declare function isTextMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`",
            "Lowercased media type essence string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readTextBody`](#readtextbody) · [`parseRequestBody`](#parserequestbody)"
    },
    {
      "title": "`isUrlEncodedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isUrlEncodedMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a lowercased media type essence equals 'application/x-www-form-urlencoded'.",
        "**Behavior & Lifecycle:** Exact string comparison against lowercased essence.",
        "**Returns:** Boolean true when essence === 'application/x-www-form-urlencoded'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-59",
        "language": "typescript",
        "filename": "api-http-router-59.ts",
        "content": "export declare function isUrlEncodedMediaType(essence: string): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`",
            "Lowercased media type essence string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readUrlEncodedBody`](#readurlencodedbody) · [`parseRequestBody`](#parserequestbody)"
    },
    {
      "title": "`json`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { json } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Direct named alias export of jsonResponse.",
        "**Behavior & Lifecycle:** Identical reference to jsonResponse.",
        "**Returns:** Frozen JSON HttpResponse.",
        "**Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values or TypeError from JSON.stringify."
      ],
      "code": {
        "id": "api-http-router-code-60",
        "language": "typescript",
        "filename": "api-http-router-60.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`",
            "Value to JSON-stringify."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-61",
        "language": "typescript",
        "filename": "api-http-router-61.ts",
        "content": "import { json } from \"@rovixjs-internal/http\";\n\nconst res = json({ created: true, id: \"ord-1\" }, 201);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`jsonResponse`](#jsonresponse) · [`HttpResponse`](#httpresponse)"
    },
    {
      "title": "`JsonBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { JsonBodyOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options extending BodyReaderOptions for readJsonBody supporting empty bodies and strict JSON media-type checking.",
        "**Behavior & Lifecycle:** allowEmpty returns undefined on blank bodies; strictMediaType enforces JSON Content-Type.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-62",
        "language": "typescript",
        "filename": "api-http-router-62.ts",
        "content": "export interface JsonBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly strictMediaType?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`",
            "When true, permits zero-byte request bodies without throwing ROVIX_BODY_EMPTY."
          ],
          [
            "`strictMediaType`",
            "Optional",
            "`boolean | undefined`",
            "Enforces application/json or *+json Content-Type when true (default true)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readJsonBody`](#readjsonbody) · [`BodyReaderOptions`](#bodyreaderoptions)"
    },
    {
      "title": "`jsonResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { jsonResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a frozen HttpResponse with a JSON-serialized body and default UTF-8 application/json Content-Type header.",
        "**Behavior & Lifecycle:** Sets default content-type to 'application/json; charset=utf-8' before applying custom init.headers (lowercased).",
        "**Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.",
        "**Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF; JSON.stringify may throw TypeError on circular/BigInt values."
      ],
      "code": {
        "id": "api-http-router-code-63",
        "language": "typescript",
        "filename": "api-http-router-63.ts",
        "content": "export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`unknown`",
            "Unknown value serialized via JSON.stringify(data)."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-64",
        "language": "typescript",
        "filename": "api-http-router-64.ts",
        "content": "import { jsonResponse } from \"@rovixjs-internal/http\";\n\nconst res = jsonResponse({ ok: true, items: [1, 2] }, { statusCode: 201, headers: { \"x-request-id\": \"req-1\" } });\nconsole.log(res.statusCode, res.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`json`](#json) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`MethodNotAllowedError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { MethodNotAllowedError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 405 Method Not Allowed.",
        "**Behavior & Lifecycle:** Sets statusCode=405.",
        "**Returns:** MethodNotAllowedError instance with statusCode 405 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-65",
        "language": "typescript",
        "filename": "api-http-router-65.ts",
        "content": "export declare class MethodNotAllowedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Method Not Allowed')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_METHOD_NOT_ALLOWED')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`MiddlewareContinuationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { MiddlewareContinuationError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Error thrown when a middleware invokes next() more than once or after the middleware has already completed.",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_MIDDLEWARE_NEXT_REPEATED' for 'repeated' or 'ROVIX_HTTP_MIDDLEWARE_NEXT_INACTIVE' for 'inactive'.",
        "**Returns:** MiddlewareContinuationError instance extending Error.",
        "**Errors & Edge Cases:** Represents an async rejection from guarded next() inside composeMiddleware."
      ],
      "code": {
        "id": "api-http-router-code-66",
        "language": "typescript",
        "filename": "api-http-router-66.ts",
        "content": "export declare class MiddlewareContinuationError extends Error {\n    readonly code: string;\n    readonly failure: MiddlewareContinuationFailure;\n    constructor(failure: MiddlewareContinuationFailure);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`failure`",
            "Required",
            "`MiddlewareContinuationFailure`",
            "'inactive' or 'repeated' continuation failure reason."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Diagnostic error code identifying duplicate or invalid next() invocation."
          ],
          [
            "`failure`",
            "readonly property (required)",
            "`MiddlewareContinuationFailure`",
            "'inactive' or 'repeated' continuation failure reason."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MiddlewareContinuationFailure`](#middlewarecontinuationfailure) · [`composeMiddleware`](#composemiddleware) · [`MiddlewareNext`](#middlewarenext)"
    },
    {
      "title": "`MiddlewareContinuationFailure`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MiddlewareContinuationFailure } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Discriminated string union ('inactive' | 'repeated') describing invalid middleware next() calls.",
        "**Behavior & Lifecycle:** Stored on MiddlewareContinuationError.failure.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-67",
        "language": "typescript",
        "filename": "api-http-router-67.ts",
        "content": "export type MiddlewareContinuationFailure = \"inactive\" | \"repeated\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`MiddlewareContinuationError`](#middlewarecontinuationerror) · [`composeMiddleware`](#composemiddleware)"
    },
    {
      "title": "`MiddlewareNext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MiddlewareNext } from \"@rovixjs-internal/http\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Continuation callback type passed to HttpMiddleware to invoke the next middleware or terminal handler.",
        "**Behavior & Lifecycle:** At runtime inside composeMiddleware, next() is guarded against repeated and post-completion invocations.",
        "**Returns:** Promise<TResult>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-68",
        "language": "typescript",
        "filename": "api-http-router-68.ts",
        "content": "export type MiddlewareNext<TResult> = () => Promise<TResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`composeMiddleware`](#composemiddleware) · [`MiddlewareContinuationError`](#middlewarecontinuationerror)"
    },
    {
      "title": "`MultipartBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MultipartBodyOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Combined options interface merging BodyReaderOptions and MultipartOptions for readMultipartBody.",
        "**Behavior & Lifecycle:** maxTotalBytes takes precedence over maxBytes in readMultipartBody.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-69",
        "language": "typescript",
        "filename": "api-http-router-69.ts",
        "content": "export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`MultipartOptions`](#multipartoptions) · [`BodyReaderOptions`](#bodyreaderoptions)"
    },
    {
      "title": "`MultipartData`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MultipartData } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parsed multipart/form-data result containing frozen form fields and an array of MultipartFile objects.",
        "**Behavior & Lifecycle:** Repeated field names are stored as frozen string arrays.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-70",
        "language": "typescript",
        "filename": "api-http-router-70.ts",
        "content": "export interface MultipartData {\n    readonly fields: Readonly<Record<string, string | readonly string[]>>;\n    readonly files: readonly MultipartFile[];\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`fields`",
            "Required",
            "`Readonly<Record<string, string | readonly string[]>>`",
            "Null-prototype record of parsed text form fields mapped to single strings or string arrays."
          ],
          [
            "`files`",
            "Required",
            "`readonly MultipartFile[]`",
            "Array of buffered MultipartFile records containing sanitized filenames and content."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MultipartFile`](#multipartfile) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`readMultipartBody`](#readmultipartbody)"
    },
    {
      "title": "`MultipartFile`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MultipartFile } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Metadata and owned Buffer payload for an uploaded file part extracted from a multipart/form-data request.",
        "**Behavior & Lifecycle:** Frozen object holding contentType (defaults to 'application/octet-stream'), Buffer copy data, sanitized filename, frozen null-prototype part headers, field name, and byte size.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-71",
        "language": "typescript",
        "filename": "api-http-router-71.ts",
        "content": "export interface MultipartFile {\n    readonly contentType: string;\n    readonly data: Buffer;\n    readonly filename: string;\n    readonly headers: Readonly<Record<string, string>>;\n    readonly name: string;\n    readonly size: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`contentType`",
            "Required",
            "`string`",
            "Declared MIME type from the uploaded part header (default application/octet-stream)."
          ],
          [
            "`data`",
            "Required",
            "`Buffer`",
            "Raw uploaded file bytes stored in a Node.js Buffer."
          ],
          [
            "`filename`",
            "Required",
            "`string`",
            "Directory-traversal-stripped basename produced by sanitizeFilename()."
          ],
          [
            "`headers`",
            "Required",
            "`Readonly<Record<string, string>>`",
            "Lowercased headers associated with this individual multipart file part."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Form field name declared in Content-Disposition."
          ],
          [
            "`size`",
            "Required",
            "`number`",
            "Byte length of the uploaded file Buffer."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MultipartData`](#multipartdata) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`sanitizeFilename`](#sanitizefilename)"
    },
    {
      "title": "`MultipartOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MultipartOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Limits configuration for multipart parsing (field count, cumulative field bytes, individual file size, file count, and total body bytes).",
        "**Behavior & Lifecycle:** maxTotalBytes is enforced by readMultipartBody before invoking parseMultipartBuffer; the remaining four limits are enforced in parseMultipartBuffer.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-72",
        "language": "typescript",
        "filename": "api-http-router-72.ts",
        "content": "export interface MultipartOptions {\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n    readonly maxTotalBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`",
            "Maximum allowed non-file text fields per request (default DEFAULT_MAX_FIELDS)."
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`",
            "Maximum aggregate byte size across text form fields (default DEFAULT_MAX_FIELDS_SIZE)."
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`",
            "Maximum size in bytes permitted per individual uploaded file part."
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`",
            "Maximum number of file parts permitted per request (default DEFAULT_MAX_FILES)."
          ],
          [
            "`maxTotalBytes`",
            "Optional",
            "`number | undefined`",
            "Combined streaming byte limit across fields, files, and multipart boundaries."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MultipartBodyOptions`](#multipartbodyoptions) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`readMultipartBody`](#readmultipartbody)"
    },
    {
      "title": "`NotFoundError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { NotFoundError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 404 Not Found.",
        "**Behavior & Lifecycle:** Sets statusCode=404.",
        "**Returns:** NotFoundError instance with statusCode 404 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-73",
        "language": "typescript",
        "filename": "api-http-router-73.ts",
        "content": "export declare class NotFoundError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Not Found')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_NOT_FOUND')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-74",
        "language": "typescript",
        "filename": "api-http-router-74.ts",
        "content": "import { NotFoundError } from \"@rovixjs-internal/http\";\n\nthrow new NotFoundError(\"User not found.\", { code: \"USER_MISSING\" });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`ParseBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ParseBodyOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options extending BodyReaderOptions for parseRequestBody automatic content-type negotiation.",
        "**Behavior & Lifecycle:** Includes allowEmpty, allowMissingContentType, multipart limit options, and an unused defaultEncoding field declared on the interface.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-75",
        "language": "typescript",
        "filename": "api-http-router-75.ts",
        "content": "export interface ParseBodyOptions extends BodyReaderOptions {\n    readonly allowEmpty?: boolean | undefined;\n    readonly allowMissingContentType?: boolean | undefined;\n    readonly defaultEncoding?: BufferEncoding | undefined;\n    readonly maxFields?: number | undefined;\n    readonly maxFieldsSize?: number | undefined;\n    readonly maxFileSize?: number | undefined;\n    readonly maxFiles?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`allowEmpty`",
            "Optional",
            "`boolean | undefined`",
            "Allow empty request bodies to return undefined instead of throwing."
          ],
          [
            "`allowMissingContentType`",
            "Optional",
            "`boolean | undefined`",
            "Allow non-empty bodies without a Content-Type header to fall back cleanly."
          ],
          [
            "`defaultEncoding`",
            "Optional",
            "`BufferEncoding | undefined`",
            "Fallback BufferEncoding used when Content-Type lacks a charset parameter."
          ],
          [
            "`maxFields`",
            "Optional",
            "`number | undefined`",
            "Maximum allowed multipart non-file fields."
          ],
          [
            "`maxFieldsSize`",
            "Optional",
            "`number | undefined`",
            "Maximum combined size in bytes for multipart text fields."
          ],
          [
            "`maxFileSize`",
            "Optional",
            "`number | undefined`",
            "Maximum size in bytes per uploaded multipart file."
          ],
          [
            "`maxFiles`",
            "Optional",
            "`number | undefined`",
            "Maximum uploaded file count permitted in a multipart request."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseRequestBody`](#parserequestbody) · [`BodyParserOptions`](#bodyparseroptions)"
    },
    {
      "title": "`ParsedMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ParsedMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structured representation of a parsed Content-Type header exposing essence, type, and lowercased parameters.",
        "**Behavior & Lifecycle:** Both essence and type contain the lowercased 'type/subtype' string; parameters is a frozen null-prototype record.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-76",
        "language": "typescript",
        "filename": "api-http-router-76.ts",
        "content": "export interface ParsedMediaType {\n    readonly essence: string;\n    readonly parameters: Readonly<Record<string, string>>;\n    readonly type: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`essence`",
            "Required",
            "`string`",
            "Normalized lowercase media type without parameters (for example \"application/json\")."
          ],
          [
            "`parameters`",
            "Required",
            "`Readonly<Record<string, string>>`",
            "Parsed lowercase parameter map from the Content-Type header (charset, boundary, etc.)."
          ],
          [
            "`type`",
            "Required",
            "`string`",
            "Primary top-level media type segment before '/' (for example \"application\" or \"text\")."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseMediaType`](#parsemediatype)"
    },
    {
      "title": "`parseMediaType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { parseMediaType } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parses an HTTP Content-Type header string into its lowercased media type essence and parameters.",
        "**Behavior & Lifecycle:** Supports token and quoted-string parameter values with backslash unescaping; lowercases parameter keys and drops '__proto__', 'constructor', and 'prototype'.",
        "**Returns:** Frozen ParsedMediaType, or undefined if headerValue is missing, empty, or lacks '/'.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-77",
        "language": "typescript",
        "filename": "api-http-router-77.ts",
        "content": "export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`headerValue`",
            "Required",
            "`string | undefined`",
            "Raw Content-Type header string or undefined."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ParsedMediaType`](#parsedmediatype) · [`isJsonMediaType`](#isjsonmediatype) · [`isUrlEncodedMediaType`](#isurlencodedmediatype) · [`isTextMediaType`](#istextmediatype) · [`isMultipartMediaType`](#ismultipartmediatype)"
    },
    {
      "title": "`parseMultipartBuffer`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { parseMultipartBuffer } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parses a buffered multipart/form-data payload into frozen fields and MultipartFile entries with strict limits and header sanitization.",
        "**Behavior & Lifecycle:** Requires initial '--<boundary>' and '\\r\\n--<boundary>' delimiters; supports immediate '--' empty form termination; skips '__proto__', 'constructor', 'prototype' in part headers and field names; copies file slices via Buffer.from() and freezes all outputs.",
        "**Returns:** Frozen MultipartData ({ fields, files }).",
        "**Errors & Edge Cases:** Throws BadRequestError ('ROVIX_MALFORMED_MULTIPART', 'ROVIX_MULTIPART_MAX_FILES_EXCEEDED', 'ROVIX_MULTIPART_MAX_FIELDS_EXCEEDED') or PayloadTooLargeError ('ROVIX_BODY_TOO_LARGE')."
      ],
      "code": {
        "id": "api-http-router-code-78",
        "language": "typescript",
        "filename": "api-http-router-78.ts",
        "content": "export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`buffer`",
            "Required",
            "`Buffer`",
            "Complete multipart payload Buffer."
          ],
          [
            "`boundary`",
            "Required",
            "`string`",
            "Validated boundary string (without leading '--')."
          ],
          [
            "`options`",
            "Optional",
            "`MultipartOptions`",
            "Optional MultipartOptions (defaults: maxFields=1000, maxFieldsSize=1_048_576, maxFileSize=10_485_760, maxFiles=10)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-79",
        "language": "typescript",
        "filename": "api-http-router-79.ts",
        "content": "import { parseMultipartBuffer, validateMultipartBoundary } from \"@rovixjs-internal/http\";\n\nconst boundary = validateMultipartBoundary(\"rovix-boundary\");\nconst body = Buffer.from(\"--rovix-boundary\\r\\nContent-Disposition: form-data; name=\\\"title\\\"\\r\\n\\r\\nHello\\r\\n--rovix-boundary--\\r\\n\");\nconst data = parseMultipartBuffer(body, boundary);\nconsole.log(data.fields[\"title\"]);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`validateMultipartBoundary`](#validatemultipartboundary) · [`sanitizeFilename`](#sanitizefilename) · [`MultipartData`](#multipartdata)"
    },
    {
      "title": "`parseQueryString`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { parseQueryString } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parses a URL query string into a frozen null-prototype dictionary with prototype-pollution protection.",
        "**Behavior & Lifecycle:** Returns a shared frozen empty null-prototype object for '' or '?'; parses via URLSearchParams and drops '__proto__', 'constructor', and 'prototype' keys.",
        "**Returns:** Frozen null-prototype record mapping keys to a single string or a frozen readonly string[] for repeated keys.",
        "**Errors & Edge Cases:** None explicitly thrown."
      ],
      "code": {
        "id": "api-http-router-code-80",
        "language": "typescript",
        "filename": "api-http-router-80.ts",
        "content": "export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`queryString`",
            "Required",
            "`string`",
            "Raw query string, with or without a leading '?'."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-81",
        "language": "typescript",
        "filename": "api-http-router-81.ts",
        "content": "import { parseQueryString } from \"@rovixjs-internal/http\";\n\nconst q = parseQueryString(\"?page=2&tag=node&tag=ts\");\nconsole.log(q[\"page\"], q[\"tag\"]);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteContext`](#routecontext)"
    },
    {
      "title": "`parseRequestBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { parseRequestBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Automatically selects and runs the appropriate body parser based on the request's Content-Type header, returning any cached parsed body immediately.",
        "**Behavior & Lifecycle:** Returns cache.parsed if already populated regardless of type. Without valid Content-Type: returns undefined for Content-Length='0' or GET/HEAD; if allowMissingContentType=true, tries readJsonBody(allowEmpty:true) and falls back on error to readTextBody. Otherwise dispatches JSON, urlencoded, text/* (using header charset), or multipart/form-data.",
        "**Returns:** Promise<T> with cached or newly parsed body, or undefined for Content-Length '0' / GET / HEAD when Content-Type is absent.",
        "**Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_MISSING_CONTENT_TYPE' or 'ROVIX_UNSUPPORTED_MEDIA_TYPE') or errors from the delegated parser."
      ],
      "code": {
        "id": "api-http-router-code-82",
        "language": "typescript",
        "filename": "api-http-router-82.ts",
        "content": "export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to inspect and parse."
          ],
          [
            "`options`",
            "Optional",
            "`ParseBodyOptions`",
            "Optional ParseBodyOptions (allowMissingContentType defaults to false)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-83",
        "language": "typescript",
        "filename": "api-http-router-83.ts",
        "content": "import { parseRequestBody, type HttpRequest } from \"@rovixjs-internal/http\";\n\nasync function readWebhookPayload(request: HttpRequest) {\n  return parseRequestBody(request, { allowMissingContentType: false });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ParseBodyOptions`](#parsebodyoptions) · [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`readJsonBody`](#readjsonbody) · [`readUrlEncodedBody`](#readurlencodedbody) · [`readTextBody`](#readtextbody) · [`readMultipartBody`](#readmultipartbody)"
    },
    {
      "title": "`PayloadTooLargeError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { PayloadTooLargeError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 413 Payload Too Large.",
        "**Behavior & Lifecycle:** Sets statusCode=413; also thrown with code 'ROVIX_BODY_TOO_LARGE' when stream/file/field byte limits are exceeded.",
        "**Returns:** PayloadTooLargeError instance with statusCode 413 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-84",
        "language": "typescript",
        "filename": "api-http-router-84.ts",
        "content": "export declare class PayloadTooLargeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Payload Too Large')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_PAYLOAD_TOO_LARGE')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`readBodyBuffer`](#readbodybuffer) · [`parseMultipartBuffer`](#parsemultipartbuffer)"
    },
    {
      "title": "`ProblemDetails`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProblemDetails } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** RFC 7807 Problem Details JSON response schema produced by createHttpErrorHandler.",
        "**Behavior & Lifecycle:** Requires status, title, and type; optionally carries code, correlationId, detail, diagnostics, instance, invalidParams, stack, and extension members.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-85",
        "language": "typescript",
        "filename": "api-http-router-85.ts",
        "content": "export interface ProblemDetails {\n    readonly code?: string | undefined;\n    readonly correlationId?: string | undefined;\n    readonly detail?: string | undefined;\n    readonly diagnostics?: Readonly<Record<string, unknown>> | undefined;\n    readonly instance?: string | undefined;\n    readonly invalidParams?: readonly unknown[] | undefined;\n    readonly stack?: string | undefined;\n    readonly status: number;\n    readonly title: string;\n    readonly type: string;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "Optional",
            "`string | undefined`",
            "Stable RovixJS or domain error code string."
          ],
          [
            "`correlationId`",
            "Optional",
            "`string | undefined`",
            "Request correlation identifier for cross-referencing logs."
          ],
          [
            "`detail`",
            "Optional",
            "`string | undefined`",
            "Human-readable explanation specific to this error occurrence."
          ],
          [
            "`diagnostics`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Structured internal diagnostic object emitted only in non-production environments."
          ],
          [
            "`instance`",
            "Optional",
            "`string | undefined`",
            "Request pathname URI identifying the failing endpoint."
          ],
          [
            "`invalidParams`",
            "Optional",
            "`readonly unknown[] | undefined`",
            "Array of field-level ValidationIssue entries emitted on validation failures."
          ],
          [
            "`stack`",
            "Optional",
            "`string | undefined`",
            "Error stack trace included in non-production environments when configured."
          ],
          [
            "`status`",
            "Required",
            "`number`",
            "HTTP numeric status code matching the response status."
          ],
          [
            "`title`",
            "Required",
            "`string`",
            "Short standardized RFC 7807 summary title."
          ],
          [
            "`type`",
            "Required",
            "`string`",
            "RFC 7807 problem type URI (for example https://rovixjs.dev/errors/400)."
          ],
          [
            "`[index]`",
            "Index",
            "`[key: string]: unknown`",
            "Allows additional RFC 7807 extension members on problem detail payloads."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions)"
    },
    {
      "title": "`readBodyBuffer`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readBodyBuffer } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Streams, size-limits, coalesces, and caches the raw request body into a single Node.js Buffer.",
        "**Behavior & Lifecycle:** Returns cached buffer or awaits in-flight bufferPromise (re-checking byteLength > maxBytes); fast-fails on finite Content-Length > maxBytes; checks request.signal.aborted initially and per chunk; enforces streaming byte limit and caches concatenated Buffer.",
        "**Returns:** Promise<Buffer> resolving to the complete raw body.",
        "**Errors & Edge Cases:** Rejects with PayloadTooLargeError ('ROVIX_BODY_TOO_LARGE') if Content-Length, cached buffer, or streamed bytes exceed maxBytes; RequestTimeoutError ('ROVIX_REQUEST_ABORTED') if aborted."
      ],
      "code": {
        "id": "api-http-router-code-86",
        "language": "typescript",
        "filename": "api-http-router-86.ts",
        "content": "export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest whose AsyncIterable body stream is consumed at most once."
          ],
          [
            "`options`",
            "Optional",
            "`BodyReaderOptions`",
            "Optional BodyReaderOptions (maxBytes defaults to DEFAULT_MAX_BODY_BYTES = 1_048_576)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes) · [`readTextBody`](#readtextbody) · [`PayloadTooLargeError`](#payloadtoolargeerror) · [`RequestTimeoutError`](#requesttimeouterror)"
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readJsonBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reads, parses, prototype-sanitizes, and caches a JSON request body with single-consumption coalescing.",
        "**Behavior & Lifecycle:** Reuses cached parsed body or coalesces concurrent calls when parsedType === 'json'. When strictMediaType=true, validates Content-Type with isJsonMediaType. Strips '__proto__', 'constructor', and 'prototype' recursively into null-prototype objects and caches parsed result (except empty allowEmpty return).",
        "**Returns:** Promise<T> containing the sanitized JSON value (or undefined when allowEmpty=true and body is blank).",
        "**Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_UNSUPPORTED_MEDIA_TYPE'), BadRequestError ('ROVIX_BODY_EMPTY' or 'ROVIX_INVALID_JSON'), or errors from readTextBody/readBodyBuffer."
      ],
      "code": {
        "id": "api-http-router-code-87",
        "language": "typescript",
        "filename": "api-http-router-87.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`JsonBodyOptions`",
            "Optional JsonBodyOptions (allowEmpty defaults to false; strictMediaType defaults to false; maxBytes defaults to 1 MB)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-88",
        "language": "typescript",
        "filename": "api-http-router-88.ts",
        "content": "import { readJsonBody, type HttpRequest } from \"@rovixjs-internal/http\";\n\nasync function parseOrderPayload(request: HttpRequest) {\n  return readJsonBody<{ sku: string; quantity: number }>(request, { maxBytes: 16_384 });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`JsonBodyOptions`](#jsonbodyoptions) · [`isJsonMediaType`](#isjsonmediatype) · [`readTextBody`](#readtextbody)"
    },
    {
      "title": "`readMultipartBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readMultipartBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates multipart/form-data Content-Type and boundary, buffers up to the multipart byte limit, parses fields/files, and caches the result.",
        "**Behavior & Lifecycle:** Reuses cached parsed body when parsedType === 'multipart'; enforces boundary validation before buffering and caches output under 'multipart'.",
        "**Returns:** Promise<MultipartData> containing frozen fields and files.",
        "**Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_UNSUPPORTED_MEDIA_TYPE') if Content-Type is not multipart/form-data, plus errors from validateMultipartBoundary, readBodyBuffer, and parseMultipartBuffer."
      ],
      "code": {
        "id": "api-http-router-code-89",
        "language": "typescript",
        "filename": "api-http-router-89.ts",
        "content": "export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`MultipartBodyOptions`",
            "Optional MultipartBodyOptions (maxTotalBytes defaults to options.maxTotalBytes ?? options.maxBytes ?? DEFAULT_MAX_MULTIPART_BYTES = 10 MB)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-90",
        "language": "typescript",
        "filename": "api-http-router-90.ts",
        "content": "import { readMultipartBody, type HttpRequest } from \"@rovixjs-internal/http\";\n\nasync function handleAvatarUpload(request: HttpRequest) {\n  return readMultipartBody(request, { maxFiles: 1, maxFileSize: 2 * 1024 * 1024 });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`MultipartBodyOptions`](#multipartbodyoptions) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`validateMultipartBoundary`](#validatemultipartboundary) · [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)"
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readTextBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reads the request body buffer and decodes it as text using an explicit encoding, Content-Type charset, or UTF-8 fallback.",
        "**Behavior & Lifecycle:** Delegates streaming/caching to readBodyBuffer; normalizes supported charset aliases (utf8/utf-8, ascii/us-ascii, latin1/iso-8859-1/binary, utf16le/utf-16le/ucs2/ucs-2, base64, hex); does not set cache.parsed.",
        "**Returns:** Promise<string> (empty string '' when body buffer has zero length).",
        "**Errors & Edge Cases:** Rejects with BadRequestError ('ROVIX_UNSUPPORTED_ENCODING') for unsupported encodings, or errors from readBodyBuffer."
      ],
      "code": {
        "id": "api-http-router-code-91",
        "language": "typescript",
        "filename": "api-http-router-91.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`TextBodyOptions`",
            "Optional TextBodyOptions (maxBytes defaults to 1 MB; encoding overrides Content-Type charset)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`TextBodyOptions`](#textbodyoptions) · [`parseMediaType`](#parsemediatype)"
    },
    {
      "title": "`readUrlEncodedBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readUrlEncodedBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parses an application/x-www-form-urlencoded body into a frozen null-prototype dictionary with key-count and prototype-pollution guards.",
        "**Behavior & Lifecycle:** Reuses cached parsed body when parsedType === 'urlencoded'; converts '+' to spaces, percent-decodes keys and values, ignores empty keys and '__proto__'/'constructor'/'prototype', freezes repeated arrays and caches result under 'urlencoded'.",
        "**Returns:** Promise<T> resolving to a frozen null-prototype dictionary mapping keys to string or frozen readonly string[].",
        "**Errors & Edge Cases:** Rejects with BadRequestError ('ROVIX_URLENCODED_MAX_KEYS_EXCEEDED' or 'ROVIX_MALFORMED_URLENCODED') or errors from readTextBody/readBodyBuffer."
      ],
      "code": {
        "id": "api-http-router-code-92",
        "language": "typescript",
        "filename": "api-http-router-92.ts",
        "content": "export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`UrlEncodedBodyOptions`",
            "Optional UrlEncodedBodyOptions (maxKeys defaults to 1000; maxBytes defaults to 1 MB)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-93",
        "language": "typescript",
        "filename": "api-http-router-93.ts",
        "content": "import { readUrlEncodedBody, type HttpRequest } from \"@rovixjs-internal/http\";\n\nasync function handleFormSubmit(request: HttpRequest) {\n  return readUrlEncodedBody<{ username?: string }>(request, { maxKeys: 50 });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`UrlEncodedBodyOptions`](#urlencodedbodyoptions) · [`readTextBody`](#readtextbody) · [`setCachedBody`](#setcachedbody)"
    },
    {
      "title": "`redirect`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { redirect } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Direct named alias export of redirectResponse.",
        "**Behavior & Lifecycle:** Identical reference to redirectResponse.",
        "**Returns:** Frozen redirect HttpResponse.",
        "**Errors & Edge Cases:** Throws HttpResponseError on invalid location, status code, or CR/LF headers."
      ],
      "code": {
        "id": "api-http-router-code-94",
        "language": "typescript",
        "filename": "api-http-router-94.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`",
            "Non-empty target URL without CR/LF."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults to 302)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-95",
        "language": "typescript",
        "filename": "api-http-router-95.ts",
        "content": "import { redirect } from \"@rovixjs-internal/http\";\n\nconst res = redirect(\"/docs/overview\", 302);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`redirectResponse`](#redirectresponse) · [`HttpResponse`](#httpresponse)"
    },
    {
      "title": "`redirectResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { redirectResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a frozen HTTP redirect response with a validated Location header, text fallback body, and redirect status code.",
        "**Behavior & Lifecycle:** Validates location and redirect status code before normalizing default and custom headers.",
        "**Returns:** Frozen HttpResponse with body 'Redirecting to <location>', lowercased headers including location and text/plain content-type, and statusCode.",
        "**Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') for non-string/empty location, CR/LF in location or custom headers, or statusCode outside {301, 302, 303, 307, 308}."
      ],
      "code": {
        "id": "api-http-router-code-96",
        "language": "typescript",
        "filename": "api-http-router-96.ts",
        "content": "export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`location`",
            "Required",
            "`string`",
            "Non-empty target URL string free of CR/LF characters."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 302; must be 301, 302, 303, 307, or 308)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-97",
        "language": "typescript",
        "filename": "api-http-router-97.ts",
        "content": "import { redirectResponse } from \"@rovixjs-internal/http\";\n\nconst res = redirectResponse(\"/docs/overview\", { statusCode: 301 });\nconsole.log(res.statusCode, res.headers?.[\"location\"]);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`redirect`](#redirect) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`RequestTimeoutError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RequestTimeoutError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 408 Request Timeout.",
        "**Behavior & Lifecycle:** Sets statusCode=408; also thrown with code 'ROVIX_REQUEST_ABORTED' if body reading is aborted.",
        "**Returns:** RequestTimeoutError instance with statusCode 408 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-98",
        "language": "typescript",
        "filename": "api-http-router-98.ts",
        "content": "export declare class RequestTimeoutError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Request Timeout')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_REQUEST_TIMEOUT')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`readBodyBuffer`](#readbodybuffer)"
    },
    {
      "title": "`resolveHttpServerConfiguration`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { resolveHttpServerConfiguration } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates optional host and port inputs against defaults and returns a frozen HttpServerConfiguration.",
        "**Behavior & Lifecycle:** Validates host has 1..255 characters with no whitespace/control characters (charCode <= 32 or 127) and port is an integer in 0..65535.",
        "**Returns:** Frozen HttpServerConfiguration ({ host, port }).",
        "**Errors & Edge Cases:** Throws HttpServerConfigurationError ('ROVIX_HTTP_CONFIGURATION_INVALID') on invalid host or port."
      ],
      "code": {
        "id": "api-http-router-code-99",
        "language": "typescript",
        "filename": "api-http-router-99.ts",
        "content": "export declare function resolveHttpServerConfiguration(input?: HttpServerConfigurationInput): HttpServerConfiguration;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`input`",
            "Optional",
            "`HttpServerConfigurationInput`",
            "Optional HttpServerConfigurationInput (defaults to {}, resolving host='127.0.0.1', port=3000)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-100",
        "language": "typescript",
        "filename": "api-http-router-100.ts",
        "content": "import { resolveHttpServerConfiguration } from \"@rovixjs-internal/http\";\n\nconst cfg = resolveHttpServerConfiguration({ port: 0 });\nconsole.log(cfg.host, cfg.port);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration) · [`HttpServerConfiguration`](#httpserverconfiguration) · [`HttpServerConfigurationError`](#httpserverconfigurationerror)"
    },
    {
      "title": "`sanitizeFilename`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { sanitizeFilename } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Sanitizes an uploaded multipart filename against control characters, path traversal separators, and leading dots.",
        "**Behavior & Lifecycle:** Strips control chars (< 32 or 127), takes substring after last '/' or '\\', trims whitespace, and strips leading dots.",
        "**Returns:** Sanitized basename string, or 'file' if nothing remains after cleaning.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-101",
        "language": "typescript",
        "filename": "api-http-router-101.ts",
        "content": "export declare function sanitizeFilename(filename: string): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`filename`",
            "Required",
            "`string`",
            "Raw filename from Content-Disposition."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-102",
        "language": "typescript",
        "filename": "api-http-router-102.ts",
        "content": "import { sanitizeFilename } from \"@rovixjs-internal/http\";\n\nconst safe = sanitizeFilename(\"../../etc/passwd\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`MultipartFile`](#multipartfile) · [`parseMultipartBuffer`](#parsemultipartbuffer)"
    },
    {
      "title": "`ServiceUnavailableError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ServiceUnavailableError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 503 Service Unavailable with expose defaulted to false.",
        "**Behavior & Lifecycle:** Sets expose=false before spreading options so explicit options.expose can override.",
        "**Returns:** ServiceUnavailableError instance with statusCode 503.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-103",
        "language": "typescript",
        "filename": "api-http-router-103.ts",
        "content": "export declare class ServiceUnavailableError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Service Unavailable')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_SERVICE_UNAVAILABLE'; expose defaults to false unless overridden in options)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`setCachedBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { setCachedBody } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Stores a parsed body value (and optional parser type tag) in the WeakMap cache associated with an HttpRequest.",
        "**Behavior & Lifecycle:** Initializes the WeakMap entry if absent and updates cache.parsed (and cache.parsedType when type is provided).",
        "**Returns:** void.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-104",
        "language": "typescript",
        "filename": "api-http-router-104.ts",
        "content": "export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest instance used as the WeakMap key."
          ],
          [
            "`body`",
            "Required",
            "`unknown`",
            "Parsed body value to store."
          ],
          [
            "`type`",
            "Optional",
            "`string`",
            "Optional parser type identifier (e.g. 'json', 'urlencoded', 'multipart')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getCachedBody`](#getcachedbody) · [`DefaultHandlerContext`](#defaulthandlercontext)"
    },
    {
      "title": "`text`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { text } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Direct named alias export of textResponse.",
        "**Behavior & Lifecycle:** Identical reference to textResponse.",
        "**Returns:** Frozen plain-text HttpResponse.",
        "**Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values."
      ],
      "code": {
        "id": "api-http-router-code-105",
        "language": "typescript",
        "filename": "api-http-router-105.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`",
            "Plain text string body."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-106",
        "language": "typescript",
        "filename": "api-http-router-106.ts",
        "content": "import { text } from \"@rovixjs-internal/http\";\n\nconst res = text(\"healthy\", 200);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`textResponse`](#textresponse) · [`HttpResponse`](#httpresponse)"
    },
    {
      "title": "`TextBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { TextBodyOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options extending BodyReaderOptions for readTextBody to force a BufferEncoding.",
        "**Behavior & Lifecycle:** When encoding is omitted, readTextBody checks Content-Type charset and falls back to 'utf8'.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-107",
        "language": "typescript",
        "filename": "api-http-router-107.ts",
        "content": "export interface TextBodyOptions extends BodyReaderOptions {\n    readonly encoding?: BufferEncoding | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`encoding`",
            "Optional",
            "`BufferEncoding | undefined`",
            "Explicit Node.js BufferEncoding overriding Content-Type charset decoding."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readTextBody`](#readtextbody) · [`BodyReaderOptions`](#bodyreaderoptions)"
    },
    {
      "title": "`textResponse`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { textResponse } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a frozen HttpResponse with a plain-text string body and default UTF-8 text/plain Content-Type header.",
        "**Behavior & Lifecycle:** Sets default content-type to 'text/plain; charset=utf-8' and merges validated custom init.headers.",
        "**Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.",
        "**Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF."
      ],
      "code": {
        "id": "api-http-router-code-108",
        "language": "typescript",
        "filename": "api-http-router-108.ts",
        "content": "export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`data`",
            "Required",
            "`string`",
            "String payload for the response body."
          ],
          [
            "`init`",
            "Optional",
            "`HttpResponseInit | number`",
            "Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-109",
        "language": "typescript",
        "filename": "api-http-router-109.ts",
        "content": "import { textResponse } from \"@rovixjs-internal/http\";\n\nconst res = textResponse(\"healthy\", 200);\nconsole.log(res.headers?.[\"content-type\"], res.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpResponse`](#httpresponse) · [`text`](#text) · [`HttpResponseError`](#httpresponseerror)"
    },
    {
      "title": "`TooManyRequestsError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { TooManyRequestsError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 429 Too Many Requests.",
        "**Behavior & Lifecycle:** Sets statusCode=429.",
        "**Returns:** TooManyRequestsError instance with statusCode 429 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-110",
        "language": "typescript",
        "filename": "api-http-router-110.ts",
        "content": "export declare class TooManyRequestsError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Too Many Requests')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_TOO_MANY_REQUESTS')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`UnauthorizedError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { UnauthorizedError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 401 Unauthorized.",
        "**Behavior & Lifecycle:** Sets statusCode=401.",
        "**Returns:** UnauthorizedError instance with statusCode 401 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-111",
        "language": "typescript",
        "filename": "api-http-router-111.ts",
        "content": "export declare class UnauthorizedError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Unauthorized')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNAUTHORIZED')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-112",
        "language": "typescript",
        "filename": "api-http-router-112.ts",
        "content": "import { UnauthorizedError } from \"@rovixjs-internal/http\";\n\nfunction assertBearerHeader(authHeader: string | undefined): string {\n  if (!authHeader || !authHeader.startsWith(\"Bearer \")) {\n    throw new UnauthorizedError(\"Bearer token is required.\");\n  }\n  return authHeader.slice(7);\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`UnprocessableEntityError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { UnprocessableEntityError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 422 Unprocessable Entity.",
        "**Behavior & Lifecycle:** Sets statusCode=422.",
        "**Returns:** UnprocessableEntityError instance with statusCode 422 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-113",
        "language": "typescript",
        "filename": "api-http-router-113.ts",
        "content": "export declare class UnprocessableEntityError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Unprocessable Entity')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNPROCESSABLE_ENTITY')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)"
    },
    {
      "title": "`UnsupportedMediaTypeError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { UnsupportedMediaTypeError } from \"@rovixjs-internal/http\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpError subclass representing HTTP 415 Unsupported Media Type.",
        "**Behavior & Lifecycle:** Sets statusCode=415; thrown by readJsonBody (strictMediaType), readMultipartBody, and parseRequestBody.",
        "**Returns:** UnsupportedMediaTypeError instance with statusCode 415 and expose=true by default.",
        "**Errors & Edge Cases:** None on construction."
      ],
      "code": {
        "id": "api-http-router-code-114",
        "language": "typescript",
        "filename": "api-http-router-114.ts",
        "content": "export declare class UnsupportedMediaTypeError extends HttpError {\n    constructor(message?: string, options?: Omit<HttpErrorOptions, \"code\"> & {\n        code?: string;\n    });\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Optional",
            "`string`",
            "Error message (defaults to 'Unsupported Media Type')."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<HttpErrorOptions, \"code\"> & { code?: string; }`",
            "Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpError`](#httperror) · [`parseRequestBody`](#parserequestbody) · [`readJsonBody`](#readjsonbody) · [`readMultipartBody`](#readmultipartbody)"
    },
    {
      "title": "`UrlEncodedBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { UrlEncodedBodyOptions } from \"@rovixjs-internal/http\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options extending BodyReaderOptions for readUrlEncodedBody to cap maximum key-value pairs.",
        "**Behavior & Lifecycle:** maxKeys defaults to 1000 inside readUrlEncodedBody.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-115",
        "language": "typescript",
        "filename": "api-http-router-115.ts",
        "content": "export interface UrlEncodedBodyOptions extends BodyReaderOptions {\n    readonly maxKeys?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`maxKeys`",
            "Optional",
            "`number | undefined`",
            "Maximum form field pairs accepted per payload to bound parser CPU work."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readUrlEncodedBody`](#readurlencodedbody) · [`BodyReaderOptions`](#bodyreaderoptions)"
    },
    {
      "title": "`validateMultipartBoundary`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { validateMultipartBoundary } from \"@rovixjs-internal/http\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates and trims a multipart Content-Type boundary parameter against RFC-compatible character and length rules.",
        "**Behavior & Lifecycle:** Requires trimmed length 1..70 matching /^[0-9a-zA-Z'()+_,-./:=? ]{1,70}$/.",
        "**Returns:** Trimmed valid boundary string.",
        "**Errors & Edge Cases:** Throws BadRequestError with code 'ROVIX_MULTIPART_MISSING_BOUNDARY' if empty/missing, or 'ROVIX_MULTIPART_INVALID_BOUNDARY' if regex fails."
      ],
      "code": {
        "id": "api-http-router-code-116",
        "language": "typescript",
        "filename": "api-http-router-116.ts",
        "content": "export declare function validateMultipartBoundary(boundary: string | undefined): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`boundary`",
            "Required",
            "`string | undefined`",
            "Raw boundary parameter value or undefined."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`parseMultipartBuffer`](#parsemultipartbuffer)"
    },
    {
      "title": "`@rovixjs-internal/router`",
      "text": "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69** (**34** canonical, **35** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`bodyParser`](#bodyparser)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`BodyParserOptions`](#bodyparseroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`BodyReaderOptions`](#bodyreaderoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ClassConstructor`](#classconstructor)",
            "`type`",
            "Public",
            "Generic constructor signature type representing a class constructible with readonly unknown[] arguments."
          ],
          [
            "[`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand)",
            "`const`",
            "Internal / Plumbing",
            "Global symbol brand ('rovix.controller_definition') used to tag and identify ControllerDefinition objects."
          ],
          [
            "[`ControllerActionDefinition`](#controlleractiondefinition)",
            "`type`",
            "Public",
            "Union type for a single controller route mapping value: method name string, inline RouteHandler, or ControllerActionOptions."
          ],
          [
            "[`ControllerActionMap`](#controlleractionmap)",
            "`type`",
            "Public",
            "Readonly map from 'METHOD /path' route keys to ControllerActionDefinition entries."
          ],
          [
            "[`ControllerActionOptions`](#controlleractionoptions)",
            "`interface`",
            "Public",
            "Detailed controller route entry configuring either an action method name or inline handler, plus optional id, metadata, and middleware."
          ],
          [
            "[`ControllerDefinition`](#controllerdefinition)",
            "`interface`",
            "Public",
            "Interface representing a defined controller with optional brand, prefix, name, middleware, and a register(routes, container?) method."
          ],
          [
            "[`ControllerOptions`](#controlleroptions)",
            "`interface`",
            "Public",
            "Options passed when registering a controller with registerController or routes.controller()."
          ],
          [
            "[`createBodyParserMiddleware`](#createbodyparsermiddleware)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`createRouter`](#createrouter)",
            "`function`",
            "Public",
            "Executes a synchronous route registration callback, compiles method-specific radix tries and middleware chains, and returns an immutable HttpRouter."
          ],
          [
            "[`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FIELDS`](#defaultmaxfields)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FILES`](#defaultmaxfiles)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DefaultHandlerContext`](#defaulthandlercontext)",
            "`class`",
            "Internal / Plumbing",
            "Default concrete class implementing RouteContext / HandlerContext with lazy query parsing, null-prototype state, response builders, and cached body readers."
          ],
          [
            "[`defineController`](#definecontroller)",
            "`function`",
            "Public",
            "Creates an immutable, branded ControllerDefinition from a route-registration callback or declarative object configuration."
          ],
          [
            "[`ExtractParamNames`](#extractparamnames)",
            "`type`",
            "Public",
            "Recursive template-literal conditional type that extracts :param and *catchAll parameter names from a route path string type."
          ],
          [
            "[`ExtractRouteParams`](#extractrouteparams)",
            "`type`",
            "Public",
            "Maps a route path literal type to a typed readonly parameter record, falling back to RouteParameters when no parameters exist."
          ],
          [
            "[`getCachedBody`](#getcachedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HandlerContext`](#handlercontext)",
            "`type`",
            "Public",
            "Type alias for RouteContext<TRequest, TParams>."
          ],
          [
            "[`HttpRouter`](#httprouter)",
            "`interface`",
            "Public",
            "Compiled immutable router interface exposing routes, match(), findAllowedMethods(), and HttpHandler-compatible handle()."
          ],
          [
            "[`isJsonMediaType`](#isjsonmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isMultipartMediaType`](#ismultipartmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isTextMediaType`](#istextmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isUrlEncodedMediaType`](#isurlencodedmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`JsonBodyOptions`](#jsonbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartBodyOptions`](#multipartbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartData`](#multipartdata)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartFile`](#multipartfile)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartOptions`](#multipartoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ParseBodyOptions`](#parsebodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ParsedMediaType`](#parsedmediatype)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseMediaType`](#parsemediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseMultipartBuffer`](#parsemultipartbuffer)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseRequestBody`](#parserequestbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readBodyBuffer`](#readbodybuffer)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readJsonBody`](#readjsonbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readMultipartBody`](#readmultipartbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readTextBody`](#readtextbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readUrlEncodedBody`](#readurlencodedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`registerController`](#registercontroller)",
            "`function`",
            "Public",
            "Mounts a functional callback, ControllerDefinition, class constructor, or controller instance onto a RouteRegistry with combined prefix and middleware."
          ],
          [
            "[`RouteConflictError`](#routeconflicterror)",
            "`class`",
            "Public",
            "Router error thrown when two routes occupy the same method-specific radix trie slot (even with different parameter names)."
          ],
          [
            "[`RouteContext`](#routecontext)",
            "`interface`",
            "Public",
            "Per-request handler and middleware context interface exposing request data, route params/query, response builders, body readers, and optional DI/observability fields."
          ],
          [
            "[`RouteDefinitionError`](#routedefinitionerror)",
            "`class`",
            "Public",
            "Router error thrown for invalid route paths, methods, parameters, duplicate route IDs, invalid router options, invalid controllers, or post-compilation mutations."
          ],
          [
            "[`RouteGroupOptions`](#routegroupoptions)",
            "`interface`",
            "Public",
            "Options interface for RouteRegistry.group() allowing group-scoped middleware."
          ],
          [
            "[`RouteHandler`](#routehandler)",
            "`type`",
            "Public",
            "Function type for a route endpoint handler receiving HandlerContext and returning an HttpResponse or Promise<HttpResponse>."
          ],
          [
            "[`RouteInfo`](#routeinfo)",
            "`interface`",
            "Public",
            "Immutable descriptor of a compiled route exposing id, metadata, normalized methods, and normalized path."
          ],
          [
            "[`RouteMatch`](#routematch)",
            "`interface`",
            "Public",
            "Result shape returned by HttpRouter.match() containing extracted params, normalized pathname, raw queryString, and matched RouteInfo."
          ],
          [
            "[`RouteMetadata`](#routemetadata)",
            "`interface`",
            "Public",
            "Readonly arbitrary key-value metadata record attached to registered routes."
          ],
          [
            "[`RouteMethodNotAllowedHandler`](#routemethodnotallowedhandler)",
            "`type`",
            "Public",
            "Custom 405 handler type receiving HandlerContext and sorted allowedMethods."
          ],
          [
            "[`RouteMiddleware`](#routemiddleware)",
            "`type`",
            "Public",
            "Type alias specializing HttpMiddleware for HandlerContext<TRequest, TParams>."
          ],
          [
            "[`RouteParameters`](#routeparameters)",
            "`type`",
            "Public",
            "Readonly dictionary type mapping route parameter names to RouteParameterValue."
          ],
          [
            "[`RouteParameterValue`](#routeparametervalue)",
            "`type`",
            "Public",
            "Type alias representing an extracted route parameter value: string | undefined."
          ],
          [
            "[`RouteRegistrationOptions`](#routeregistrationoptions)",
            "`interface`",
            "Public",
            "Optional per-route registration configuration specifying custom id, metadata, and route-level middleware."
          ],
          [
            "[`RouteRegistry`](#routeregistry)",
            "`interface`",
            "Public",
            "Mutable registration interface passed to the createRouter configure callback for declaring middleware, routes, groups, and controllers."
          ],
          [
            "[`RouteRequestTargetError`](#routerequesttargeterror)",
            "`class`",
            "Public",
            "Router error thrown when an incoming request URL/target contains malformed percent encoding, unsafe paths, fragments, non-HTTP(S) schemes, or credentials."
          ],
          [
            "[`RouterError`](#routererror)",
            "`class`",
            "Public",
            "Base error class for all router definition, conflict, and request-target parsing errors."
          ],
          [
            "[`RouterOptions`](#routeroptions)",
            "`interface`",
            "Public",
            "Configuration options interface for createRouter controlling trailing slashes, autoHead, autoOptions, methodNotAllowed, notFound, container, and logger."
          ],
          [
            "[`sanitizeFilename`](#sanitizefilename)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`setCachedBody`](#setcachedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`STANDARD_HTTP_METHODS`](#standardhttpmethods)",
            "`const`",
            "Public",
            "Frozen readonly tuple of the 7 standard HTTP methods registered by RouteRegistry.all(): DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT."
          ],
          [
            "[`StandardHttpMethod`](#standardhttpmethod)",
            "`type`",
            "Public",
            "String literal union type derived from STANDARD_HTTP_METHODS."
          ],
          [
            "[`TextBodyOptions`](#textbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`UrlEncodedBodyOptions`](#urlencodedbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`validateMultipartBoundary`](#validatemultipartboundary)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ]
        ]
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "**Re-exports from Upstream Packages (35):** `@rovixjs-internal/router` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitions here."
      }
    },
    {
      "title": "`ClassConstructor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ClassConstructor } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generic constructor signature type representing a class constructible with readonly unknown[] arguments.",
        "**Behavior & Lifecycle:** Accepted by RouteRegistry.controller/registerController and NodeHttpApplicationOptions.providers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-117",
        "language": "typescript",
        "filename": "api-http-router-117.ts",
        "content": "export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`registerController`](#registercontroller) · [`defineController`](#definecontroller) · [`ControllerOptions`](#controlleroptions)"
    },
    {
      "title": "`CONTROLLER_DEFINITION_BRAND`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { CONTROLLER_DEFINITION_BRAND } from \"@rovixjs-internal/router\";`",
        "**Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Global symbol brand ('rovix.controller_definition') used to tag and identify ControllerDefinition objects.",
        "**Behavior & Lifecycle:** Attached as a non-enumerable/frozen property key on objects returned by defineController and checked by isControllerDefinition.",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-118",
        "language": "typescript",
        "filename": "api-http-router-118.ts",
        "content": "export declare const CONTROLLER_DEFINITION_BRAND: unique symbol;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ControllerDefinition`](#controllerdefinition) · [`defineController`](#definecontroller) · [`registerController`](#registercontroller)"
    },
    {
      "title": "`ControllerActionDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ControllerActionDefinition } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type for a single controller route mapping value: method name string, inline RouteHandler, or ControllerActionOptions.",
        "**Behavior & Lifecycle:** Evaluated per entry of ControllerActionMap inside registerController.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-119",
        "language": "typescript",
        "filename": "api-http-router-119.ts",
        "content": "export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ControllerActionMap`](#controlleractionmap) · [`ControllerActionOptions`](#controlleractionoptions)"
    },
    {
      "title": "`ControllerActionMap`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ControllerActionMap } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Readonly map from 'METHOD /path' route keys to ControllerActionDefinition entries.",
        "**Behavior & Lifecycle:** Used in ControllerOptions.routes, static Class.routes, and defineController({ routes }).",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-120",
        "language": "typescript",
        "filename": "api-http-router-120.ts",
        "content": "export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ControllerActionDefinition`](#controlleractiondefinition) · [`ControllerOptions`](#controlleroptions) · [`defineController`](#definecontroller)"
    },
    {
      "title": "`ControllerActionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ControllerActionOptions } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Detailed controller route entry configuring either an action method name or inline handler, plus optional id, metadata, and middleware.",
        "**Behavior & Lifecycle:** action takes precedence over handler if both are defined inside registerController.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-121",
        "language": "typescript",
        "filename": "api-http-router-121.ts",
        "content": "export interface ControllerActionOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly action?: string | undefined;\n    readonly handler?: RouteHandler<TRequest> | undefined;\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`action`",
            "Optional",
            "`string | undefined`",
            "Method name invoked on the resolved class controller instance."
          ],
          [
            "`handler`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`",
            "Standalone handler function used when overriding or omitting a class method name."
          ],
          [
            "`id`",
            "Optional",
            "`string | undefined`",
            "Explicit unique route identifier exposed on RouteInfo.id."
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`",
            "Custom metadata record attached to this controller route."
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`",
            "Middleware array executed before the controller action runs."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ControllerActionDefinition`](#controlleractiondefinition) · [`ControllerActionMap`](#controlleractionmap) · [`registerController`](#registercontroller)"
    },
    {
      "title": "`ControllerDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ControllerDefinition } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Interface representing a defined controller with optional brand, prefix, name, middleware, and a register(routes, container?) method.",
        "**Behavior & Lifecycle:** Produced by defineController and consumed by registerController.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-122",
        "language": "typescript",
        "filename": "api-http-router-122.ts",
        "content": "export interface ControllerDefinition<TRequest extends HttpRequest = HttpRequest> {\n    readonly [CONTROLLER_DEFINITION_BRAND]?: true | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    register(routes: RouteRegistry<TRequest>, container?: unknown): void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`[CONTROLLER_DEFINITION_BRAND]`",
            "Optional",
            "`true | undefined`",
            "Internal symbol brand marking objects constructed via defineController()."
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`",
            "Controller-wide middleware applied before every route in this controller."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Optional logical controller name used for diagnostics."
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`",
            "Default path prefix mounted when registered onto RouteRegistry."
          ],
          [
            "`register`",
            "Required",
            "`(routes: RouteRegistry<TRequest>, container?: unknown) => void`",
            "Internal binder called by router/app to attach routes with container DI resolution."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand) · [`defineController`](#definecontroller) · [`registerController`](#registercontroller)"
    },
    {
      "title": "`ControllerOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ControllerOptions } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options passed when registering a controller with registerController or routes.controller().",
        "**Behavior & Lifecycle:** Allows overriding or supplying DI container, middleware, prefix, and routes.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-123",
        "language": "typescript",
        "filename": "api-http-router-123.ts",
        "content": "export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly container?: unknown;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`container`",
            "Optional",
            "`unknown`",
            "Explicit ApplicationContainer used to resolve controller class tokens when omitted on router."
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`",
            "Additional middleware mounted around this controller registration call."
          ],
          [
            "`prefix`",
            "Optional",
            "`string | undefined`",
            "Path prefix override prepended onto the controller's own prefix."
          ],
          [
            "`routes`",
            "Optional",
            "`ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined`",
            "Inline route action map or RouteRegistry callback when registering raw classes or objects."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`registerController`](#registercontroller) · [`ControllerActionMap`](#controlleractionmap) · [`RouteRegistry`](#routeregistry)"
    },
    {
      "title": "`createRouter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createRouter } from \"@rovixjs-internal/router\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Executes a synchronous route registration callback, compiles method-specific radix tries and middleware chains, and returns an immutable HttpRouter.",
        "**Behavior & Lifecycle:** Closes registry after configure(), composes [global+group scopes, route middleware, handler], enforces static > :param > *catchAll precedence independent of registration order. router.handle() returns 400 on RouteRequestTargetError, dispatches matched route, optionally handles HEAD->GET (autoHead) and OPTIONS->204 Allow (autoOptions), 405 Allow (methodNotAllowed), or 404 wrapped in global middleware. match() and findAllowedMethods() do not catch RouteRequestTargetError.",
        "**Returns:** Frozen HttpRouter<TRequest> ({ findAllowedMethods, handle, match, routes }).",
        "**Errors & Edge Cases:** Throws RouteDefinitionError on invalid options/routes/ids/middleware or post-compile registry use; RouteConflictError on duplicate method+path pattern; RouteRequestTargetError from match()/findAllowedMethods() on unsafe URLs."
      ],
      "code": {
        "id": "api-http-router-code-124",
        "language": "typescript",
        "filename": "api-http-router-124.ts",
        "content": "export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`configure`",
            "Required",
            "`RouteConfigure<TRequest>`",
            "Synchronous callback (routes: RouteRegistry<TRequest>) => void."
          ],
          [
            "`options`",
            "Optional",
            "`RouterOptions<TRequest>`",
            "Optional RouterOptions<TRequest> (defaults: trailingSlash='ignore', autoHead=undefined, autoOptions=undefined, methodNotAllowed=undefined, notFound=404)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-125",
        "language": "typescript",
        "filename": "api-http-router-125.ts",
        "content": "import { Readable } from \"node:stream\";\nimport { createRouter } from \"@rovixjs-internal/router\";\n\nconst router = createRouter((routes) => {\n  routes.get(\"/users/:id\", (ctx) => ctx.json({ id: ctx.getParam(\"id\") }));\n});\nconst res = await router.handle({\n  body: Readable.from([]),\n  headers: {},\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/users/42\",\n});\nconsole.log(res.statusCode, res.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`HttpRouter`](#httprouter) · [`RouterOptions`](#routeroptions) · [`RouteRegistry`](#routeregistry) · [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteConflictError`](#routeconflicterror)"
    },
    {
      "title": "`DefaultHandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DefaultHandlerContext } from \"@rovixjs-internal/router\";`",
        "**Kind:** `class` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Default concrete class implementing RouteContext / HandlerContext with lazy query parsing, null-prototype state, response builders, and cached body readers.",
        "**Behavior & Lifecycle:** Lazily parses query via parseQueryString and lazily allocates null-prototype state. Syncs body getter/setter with WeakMap cache; readText/readJson/readUrlEncoded/readMultipart/parseBody cache into this.body, whereas readBody returns Buffer without setting this.body. Uses ES private # fields (#body, #query, #state, #extra), so Object.create(ctx) wrappers fail if accessing those fields.",
        "**Returns:** DefaultHandlerContext<TRequest, TParams> instance.",
        "**Errors & Edge Cases:** Delegates body-parsing errors and response validation errors to underlying @rovixjs-internal/http helpers."
      ],
      "code": {
        "id": "api-http-router-code-126",
        "language": "typescript",
        "filename": "api-http-router-126.ts",
        "content": "export declare class DefaultHandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> implements HandlerContext<TRequest, TParams> {\n    #private;\n    readonly allowedMethods?: readonly string[] | undefined;\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly queryString: string;\n    readonly request: TRequest;\n    readonly route?: RouteInfo | undefined;\n    constructor(request: TRequest, pathname: string, queryString: string, params: TParams, route?: RouteInfo, allowedMethods?: readonly string[], extra?: {\n        container?: unknown;\n        logger?: unknown;\n    });\n    get method(): string;\n    get url(): string;\n    get headers(): TRequest[\"headers\"];\n    get signal(): AbortSignal;\n    get raw(): unknown;\n    get metadata(): RouteMetadata;\n    get query(): Readonly<Record<string, string | readonly string[]>>;\n    get state(): Record<string, unknown>;\n    get logger(): unknown;\n    get trace(): unknown;\n    get span(): unknown;\n    get metrics(): unknown;\n    get container(): unknown;\n    getQuery(name: string): string | undefined;\n    getQueryAll(name: string): readonly string[];\n    getParam<K extends keyof TParams>(name: K): TParams[K];\n    getParam(name: string): string | undefined;\n    getHeader(name: string): string | undefined;\n    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;\n    text(data: string, init?: HttpResponseInit | number): HttpResponse;\n    html(data: string, init?: HttpResponseInit | number): HttpResponse;\n    empty(init?: HttpResponseInit | number): HttpResponse;\n    redirect(location: string, init?: HttpResponseInit | number): HttpResponse;\n    get body(): unknown;\n    set body(value: unknown);\n    readBody(options?: BodyReaderOptions): Promise<Buffer>;\n    readText(options?: TextBodyOptions): Promise<string>;\n    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;\n    readUrlEncoded<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>;\n    readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>;\n    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`TRequest`",
            "Underlying HTTP request object implementing HttpRequest."
          ],
          [
            "`pathname`",
            "Required",
            "`string`",
            "Decoded request URL pathname excluding query string."
          ],
          [
            "`queryString`",
            "Required",
            "`string`",
            "Raw request query string without leading '?'."
          ],
          [
            "`params`",
            "Required",
            "`TParams`",
            "Matched dynamic route parameters extracted from the URL path."
          ],
          [
            "`route`",
            "Optional",
            "`RouteInfo`",
            "Matched RouteInfo metadata descriptor when dispatched by HttpRouter."
          ],
          [
            "`allowedMethods`",
            "Optional",
            "`readonly string[]`",
            "Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers."
          ],
          [
            "`extra`",
            "Optional",
            "`{ container?: unknown; logger?: unknown; }`",
            "Optional { container?, logger? } fallback bindings."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`allowedMethods`",
            "readonly property (optional)",
            "`readonly string[] | undefined`",
            "Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers."
          ],
          [
            "`params`",
            "readonly property (required)",
            "`TParams`",
            "Matched dynamic route parameters extracted from the URL path."
          ],
          [
            "`pathname`",
            "readonly property (required)",
            "`string`",
            "Decoded request URL pathname excluding query string."
          ],
          [
            "`queryString`",
            "readonly property (required)",
            "`string`",
            "Raw request query string without leading '?'."
          ],
          [
            "`request`",
            "readonly property (required)",
            "`TRequest`",
            "Underlying HTTP request object implementing HttpRequest."
          ],
          [
            "`route`",
            "readonly property (optional)",
            "`RouteInfo | undefined`",
            "Matched RouteInfo metadata descriptor when dispatched by HttpRouter."
          ],
          [
            "`method`",
            "getter",
            "`string`",
            "Normalized uppercase HTTP request method string (GET, POST, etc.)."
          ],
          [
            "`url`",
            "getter",
            "`string`",
            "Raw incoming request URL target string including query string."
          ],
          [
            "`headers`",
            "getter",
            "`TRequest[\"headers\"]`",
            "Lowercased incoming HTTP request headers record."
          ],
          [
            "`signal`",
            "getter",
            "`AbortSignal`",
            "AbortSignal propagated from request teardown and client disconnects."
          ],
          [
            "`raw`",
            "getter",
            "`unknown`",
            "Underlying transport request object (for example IncomingMessage in @rovixjs-internal/node)."
          ],
          [
            "`metadata`",
            "getter",
            "`RouteMetadata`",
            "Merged static metadata object attached on route registration."
          ],
          [
            "`query`",
            "getter",
            "`Readonly<Record<string, string | readonly string[]>>`",
            "Parsed URL query parameters with string values or string arrays for repeated keys."
          ],
          [
            "`state`",
            "getter",
            "`Record<string, unknown>`",
            "Mutable per-request state map shared between middleware and the final route handler."
          ],
          [
            "`logger`",
            "getter",
            "`unknown`",
            "Request-scoped logger attached by logger middleware when registered."
          ],
          [
            "`trace`",
            "getter",
            "`unknown`",
            "Active W3C TraceContext associated with the incoming request."
          ],
          [
            "`span`",
            "getter",
            "`unknown`",
            "Active observability Span attached to this request when tracing is enabled."
          ],
          [
            "`metrics`",
            "getter",
            "`unknown`",
            "Active MetricsRegistry reference attached by observability middleware when configured."
          ],
          [
            "`container`",
            "getter",
            "`unknown`",
            "Active ApplicationContainer (or RequestScopeContainer) attached to this request context."
          ],
          [
            "`getQuery`",
            "method",
            "`getQuery(name: string): string | undefined`",
            "Returns the first query parameter value for key, or undefined if missing."
          ],
          [
            "`getQueryAll`",
            "method",
            "`getQueryAll(name: string): readonly string[]`",
            "Returns all query values for key as an array (empty array if absent)."
          ],
          [
            "`getParam`",
            "method",
            "`getParam<K extends keyof TParams>(name: K): TParams[K]`",
            "Returns a dynamic route parameter value by name or undefined."
          ],
          [
            "`getParam`",
            "method",
            "`getParam(name: string): string | undefined`",
            "Returns a dynamic route parameter value by name or undefined."
          ],
          [
            "`getHeader`",
            "method",
            "`getHeader(name: string): string | undefined`",
            "Returns a normalized single string value for a header name (case-insensitive)."
          ],
          [
            "`json`",
            "method",
            "`json(data: unknown, init?: HttpResponseInit | number): HttpResponse`",
            "Creates a JSON-serialized HttpResponse (200 by default) with content-type application/json."
          ],
          [
            "`text`",
            "method",
            "`text(data: string, init?: HttpResponseInit | number): HttpResponse`",
            "Creates a plain-text HttpResponse (200 by default) with content-type text/plain."
          ],
          [
            "`html`",
            "method",
            "`html(data: string, init?: HttpResponseInit | number): HttpResponse`",
            "Creates an HTML HttpResponse (200 by default) with content-type text/html; charset=utf-8."
          ],
          [
            "`empty`",
            "method",
            "`empty(init?: HttpResponseInit | number): HttpResponse`",
            "Creates a bodyless HttpResponse (204 No Content by default)."
          ],
          [
            "`redirect`",
            "method",
            "`redirect(location: string, init?: HttpResponseInit | number): HttpResponse`",
            "Creates an HTTP redirect response (302 by default) setting the Location header."
          ],
          [
            "`body`",
            "getter",
            "`unknown`",
            "Cached pre-parsed request body populated by bodyParser middleware or body reader methods."
          ],
          [
            "`body`",
            "setter",
            "`(value: unknown)`",
            "Cached pre-parsed request body populated by bodyParser middleware or body reader methods."
          ],
          [
            "`readBody`",
            "method",
            "`readBody(options?: BodyReaderOptions): Promise<Buffer>`",
            "Reads the bounded raw request body into a Buffer enforcing BodyReaderOptions.maxBytes."
          ],
          [
            "`readText`",
            "method",
            "`readText(options?: TextBodyOptions): Promise<string>`",
            "Reads and decodes a text/* payload using header charset or UTF-8 fallback."
          ],
          [
            "`readJson`",
            "method",
            "`readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>`",
            "Streams, enforces size limits, parses JSON, and strips prototype-pollution keys."
          ],
          [
            "`readUrlEncoded`",
            "method",
            "`readUrlEncoded<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>`",
            "Reads and parses application/x-www-form-urlencoded form fields safely."
          ],
          [
            "`readMultipart`",
            "method",
            "`readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>`",
            "Streams and parses multipart/form-data fields and uploaded files into MultipartData."
          ],
          [
            "`parseBody`",
            "method",
            "`parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>`",
            "Negotiates Content-Type and parses JSON, URL-encoded, text, or multipart request bodies."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteContext`](#routecontext) · [`HandlerContext`](#handlercontext) · [`createRouter`](#createrouter)"
    },
    {
      "title": "`defineController`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineController } from \"@rovixjs-internal/router\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates an immutable, branded ControllerDefinition from a route-registration callback or declarative object configuration.",
        "**Behavior & Lifecycle:** When routes is a function, register() invokes it directly; when routes is a ControllerActionMap, register() delegates to registerController(routesRegistry, controller ?? {}, { container?, routes }). Note: when routes is a function on the object form, container is not forwarded to it.",
        "**Returns:** Frozen ControllerDefinition<TRequest> tagged with CONTROLLER_DEFINITION_BRAND.",
        "**Errors & Edge Cases:** None on creation; route/controller errors occur when registered."
      ],
      "code": {
        "id": "api-http-router-code-127",
        "language": "typescript",
        "filename": "api-http-router-127.ts",
        "content": "export declare function defineController<TRequest extends HttpRequest = HttpRequest>(definition: {\n    readonly controller?: ClassConstructor | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n    readonly name?: string | undefined;\n    readonly prefix?: string | undefined;\n    readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void);\n} | ((routes: RouteRegistry<TRequest>) => void)): ControllerDefinition<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`{ readonly controller?: ClassConstructor | undefined; readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined; readonly name?: string | undefined; readonly prefix?: string | undefined; readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void); } | ((routes: RouteRegistry<TRequest>) => void)`",
            "Either a callback (routes) => void, or { controller?, middleware?, name?, prefix?, routes }."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-128",
        "language": "typescript",
        "filename": "api-http-router-128.ts",
        "content": "import { createRouter, defineController, type RouteContext } from \"@rovixjs-internal/router\";\n\nclass HealthController {\n  check(ctx: RouteContext) { return ctx.json({ ok: true }); }\n}\nconst def = defineController({\n  controller: HealthController,\n  prefix: \"/health\",\n  routes: { \"GET /live\": \"check\" },\n});\nconst router = createRouter((r) => r.controller(def));\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ControllerDefinition`](#controllerdefinition) · [`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand) · [`registerController`](#registercontroller)"
    },
    {
      "title": "`ExtractParamNames`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ExtractParamNames } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Recursive template-literal conditional type that extracts :param and *catchAll parameter names from a route path string type.",
        "**Behavior & Lifecycle:** Used by ExtractRouteParams to infer typed params for route handlers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-129",
        "language": "typescript",
        "filename": "api-http-router-129.ts",
        "content": "export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ExtractRouteParams`](#extractrouteparams)"
    },
    {
      "title": "`ExtractRouteParams`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ExtractRouteParams } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Maps a route path literal type to a typed readonly parameter record, falling back to RouteParameters when no parameters exist.",
        "**Behavior & Lifecycle:** Used on RouteRegistry and NodeHttpApplication route methods for compile-time ctx.params and ctx.getParam() typing.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-130",
        "language": "typescript",
        "filename": "api-http-router-130.ts",
        "content": "export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{\n    [K in ExtractParamNames<TPath>]: RouteParameterValue;\n} & Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ExtractParamNames`](#extractparamnames) · [`RouteParameters`](#routeparameters) · [`RouteRegistry`](#routeregistry)"
    },
    {
      "title": "`HandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HandlerContext } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias for RouteContext<TRequest, TParams>.",
        "**Behavior & Lifecycle:** Interchangeable with RouteContext across handlers, middleware, and controllers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-131",
        "language": "typescript",
        "filename": "api-http-router-131.ts",
        "content": "export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RouteContext`](#routecontext) · [`RouteHandler`](#routehandler) · [`RouteMiddleware`](#routemiddleware)"
    },
    {
      "title": "`HttpRouter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { HttpRouter } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiled immutable router interface exposing routes, match(), findAllowedMethods(), and HttpHandler-compatible handle().",
        "**Behavior & Lifecycle:** Returned as a frozen object by createRouter.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-132",
        "language": "typescript",
        "filename": "api-http-router-132.ts",
        "content": "export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {\n    readonly findAllowedMethods: (url: string) => readonly string[];\n    readonly handle: HttpHandler<TRequest>;\n    readonly routes: readonly RouteInfo[];\n    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`findAllowedMethods`",
            "Required",
            "`(url: string) => readonly string[]`",
            "Returns all registered HTTP methods matching url for Allow header and 405 responses."
          ],
          [
            "`handle`",
            "Required",
            "`HttpHandler<TRequest>`",
            "Matches and executes middleware + handler pipeline returning a frozen HttpResponse."
          ],
          [
            "`routes`",
            "Required",
            "`readonly RouteInfo[]`",
            "Frozen catalog of all compiled RouteInfo descriptors registered on the router."
          ],
          [
            "`match`",
            "Required",
            "`<TParams extends RouteParameters = RouteParameters>(method: string, url: string) => RouteMatch<TParams> | undefined`",
            "Performs pure O(1)/radix route lookup returning matched RouteMatch or undefined without running handlers."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createRouter`](#createrouter) · [`RouteMatch`](#routematch) · [`RouteInfo`](#routeinfo)"
    },
    {
      "title": "`registerController`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { registerController } from \"@rovixjs-internal/router\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Mounts a functional callback, ControllerDefinition, class constructor, or controller instance onto a RouteRegistry with combined prefix and middleware.",
        "**Behavior & Lifecycle:** Resolves ClassConstructor from options.container.get(cls) if container.has(cls), else calls new cls(). Merges options.prefix/middleware with static/definition prefix/middleware, wraps in routes.group() if non-empty, and binds 'METHOD /path' action methods via actionMethod.call(instance, ctx).",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws RouteDefinitionError ('ROVIX_ROUTER_ROUTE_INVALID') if controller type is invalid, instantiation throws, routes/register are missing, route key format is not 'METHOD /path', action method is missing on instance, or route entry lacks action/handler."
      ],
      "code": {
        "id": "api-http-router-code-133",
        "language": "typescript",
        "filename": "api-http-router-133.ts",
        "content": "export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`routes`",
            "Required",
            "`RouteRegistry<TRequest>`",
            "Target RouteRegistry<TRequest>."
          ],
          [
            "`controller`",
            "Required",
            "`ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void)`",
            "Callback function, ControllerDefinition, ClassConstructor, or controller object instance."
          ],
          [
            "`options`",
            "Optional",
            "`ControllerOptions<TRequest>`",
            "Optional ControllerOptions<TRequest> (defaults to {}; provides container, prefix, middleware, routes)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-134",
        "language": "typescript",
        "filename": "api-http-router-134.ts",
        "content": "import { createRouter, registerController, type RouteContext } from \"@rovixjs-internal/router\";\n\nclass PingController {\n  ping(ctx: RouteContext) { return ctx.text(\"pong\"); }\n}\nconst router = createRouter((routes) => {\n  registerController(routes, new PingController(), {\n    prefix: \"/api\",\n    routes: { \"GET /ping\": \"ping\" },\n  });\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`defineController`](#definecontroller) · [`ControllerDefinition`](#controllerdefinition) · [`ControllerOptions`](#controlleroptions) · [`RouteDefinitionError`](#routedefinitionerror)"
    },
    {
      "title": "`RouteConflictError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RouteConflictError } from \"@rovixjs-internal/router\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Router error thrown when two routes occupy the same method-specific radix trie slot (even with different parameter names).",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_ROUTER_ROUTE_CONFLICT' and exposes method, routeId, and conflictingRouteId.",
        "**Returns:** RouteConflictError instance extending RouterError.",
        "**Errors & Edge Cases:** Thrown synchronously during createRouter compilation."
      ],
      "code": {
        "id": "api-http-router-code-135",
        "language": "typescript",
        "filename": "api-http-router-135.ts",
        "content": "export declare class RouteConflictError extends RouterError {\n    readonly conflictingRouteId: string;\n    readonly method: string;\n    readonly routeId: string;\n    constructor(method: string, routeId: string, conflictingRouteId: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`method`",
            "Required",
            "`string`",
            "Uppercased HTTP method with the conflict."
          ],
          [
            "`routeId`",
            "Required",
            "`string`",
            "ID of the newly inserted route."
          ],
          [
            "`conflictingRouteId`",
            "Required",
            "`string`",
            "ID of the existing route already occupying that trie edge/node."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`conflictingRouteId`",
            "readonly property (required)",
            "`string`",
            "ID of the existing route already occupying that trie edge/node."
          ],
          [
            "`method`",
            "readonly property (required)",
            "`string`",
            "Uppercased HTTP method with the conflict."
          ],
          [
            "`routeId`",
            "readonly property (required)",
            "`string`",
            "ID of the newly inserted route."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter)"
    },
    {
      "title": "`RouteContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteContext } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Per-request handler and middleware context interface exposing request data, route params/query, response builders, body readers, and optional DI/observability fields.",
        "**Behavior & Lifecycle:** Implemented by DefaultHandlerContext; passed to route handlers, middleware, notFound, and methodNotAllowed handlers.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-136",
        "language": "typescript",
        "filename": "api-http-router-136.ts",
        "content": "export interface RouteContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly allowedMethods?: readonly string[] | undefined;\n    body?: unknown;\n    readonly container?: unknown;\n    readonly headers: TRequest[\"headers\"];\n    readonly logger?: unknown;\n    readonly metadata: RouteMetadata;\n    readonly method: string;\n    readonly metrics?: unknown;\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly query: Readonly<Record<string, string | readonly string[]>>;\n    readonly queryString: string;\n    readonly raw?: unknown;\n    readonly request: TRequest;\n    readonly route?: RouteInfo | undefined;\n    readonly signal: AbortSignal;\n    readonly span?: unknown;\n    readonly state: Record<string, unknown>;\n    readonly trace?: unknown;\n    readonly url: string;\n    empty(init?: HttpResponseInit | number): HttpResponse;\n    getHeader(name: string): string | undefined;\n    getParam<K extends keyof TParams>(name: K): TParams[K];\n    getParam(name: string): string | undefined;\n    getQuery(name: string): string | undefined;\n    getQueryAll(name: string): readonly string[];\n    html(data: string, init?: HttpResponseInit | number): HttpResponse;\n    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;\n    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;\n    readBody(options?: BodyReaderOptions): Promise<Buffer>;\n    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;\n    readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>;\n    readText(options?: TextBodyOptions): Promise<string>;\n    readUrlEncoded<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>;\n    redirect(location: string, init?: HttpResponseInit | number): HttpResponse;\n    text(data: string, init?: HttpResponseInit | number): HttpResponse;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`allowedMethods`",
            "Optional",
            "`readonly string[] | undefined`",
            "Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers."
          ],
          [
            "`body`",
            "Optional",
            "`unknown`",
            "Cached pre-parsed request body populated by bodyParser middleware or body reader methods."
          ],
          [
            "`container`",
            "Optional",
            "`unknown`",
            "Active ApplicationContainer (or RequestScopeContainer) attached to this request context."
          ],
          [
            "`headers`",
            "Required",
            "`TRequest[\"headers\"]`",
            "Lowercased incoming HTTP request headers record."
          ],
          [
            "`logger`",
            "Optional",
            "`unknown`",
            "Request-scoped logger attached by logger middleware when registered."
          ],
          [
            "`metadata`",
            "Required",
            "`RouteMetadata`",
            "Merged static metadata object attached on route registration."
          ],
          [
            "`method`",
            "Required",
            "`string`",
            "Normalized uppercase HTTP request method string (GET, POST, etc.)."
          ],
          [
            "`metrics`",
            "Optional",
            "`unknown`",
            "Active MetricsRegistry reference attached by observability middleware when configured."
          ],
          [
            "`params`",
            "Required",
            "`TParams`",
            "Matched dynamic route parameters extracted from the URL path."
          ],
          [
            "`pathname`",
            "Required",
            "`string`",
            "Decoded request URL pathname excluding query string."
          ],
          [
            "`query`",
            "Required",
            "`Readonly<Record<string, string | readonly string[]>>`",
            "Parsed URL query parameters with string values or string arrays for repeated keys."
          ],
          [
            "`queryString`",
            "Required",
            "`string`",
            "Raw request query string without leading '?'."
          ],
          [
            "`raw`",
            "Optional",
            "`unknown`",
            "Underlying transport request object (for example IncomingMessage in @rovixjs-internal/node)."
          ],
          [
            "`request`",
            "Required",
            "`TRequest`",
            "Underlying HTTP request object implementing HttpRequest."
          ],
          [
            "`route`",
            "Optional",
            "`RouteInfo | undefined`",
            "Matched RouteInfo metadata descriptor when dispatched by HttpRouter."
          ],
          [
            "`signal`",
            "Required",
            "`AbortSignal`",
            "AbortSignal propagated from request teardown and client disconnects."
          ],
          [
            "`span`",
            "Optional",
            "`unknown`",
            "Active observability Span attached to this request when tracing is enabled."
          ],
          [
            "`state`",
            "Required",
            "`Record<string, unknown>`",
            "Mutable per-request state map shared between middleware and the final route handler."
          ],
          [
            "`trace`",
            "Optional",
            "`unknown`",
            "Active W3C TraceContext associated with the incoming request."
          ],
          [
            "`url`",
            "Required",
            "`string`",
            "Raw incoming request URL target string including query string."
          ],
          [
            "`empty`",
            "Required",
            "`(init?: HttpResponseInit | number) => HttpResponse`",
            "Creates a bodyless HttpResponse (204 No Content by default)."
          ],
          [
            "`getHeader`",
            "Required",
            "`(name: string) => string | undefined`",
            "Returns a normalized single string value for a header name (case-insensitive)."
          ],
          [
            "`getParam`",
            "Required",
            "`<K extends keyof TParams>(name: K) => TParams[K]`",
            "Returns a dynamic route parameter value by name or undefined."
          ],
          [
            "`getParam`",
            "Required",
            "`(name: string) => string | undefined`",
            "Returns a dynamic route parameter value by name or undefined."
          ],
          [
            "`getQuery`",
            "Required",
            "`(name: string) => string | undefined`",
            "Returns the first query parameter value for key, or undefined if missing."
          ],
          [
            "`getQueryAll`",
            "Required",
            "`(name: string) => readonly string[]`",
            "Returns all query values for key as an array (empty array if absent)."
          ],
          [
            "`html`",
            "Required",
            "`(data: string, init?: HttpResponseInit | number) => HttpResponse`",
            "Creates an HTML HttpResponse (200 by default) with content-type text/html; charset=utf-8."
          ],
          [
            "`json`",
            "Required",
            "`(data: unknown, init?: HttpResponseInit | number) => HttpResponse`",
            "Creates a JSON-serialized HttpResponse (200 by default) with content-type application/json."
          ],
          [
            "`parseBody`",
            "Required",
            "`<T = unknown>(options?: ParseBodyOptions) => Promise<T>`",
            "Negotiates Content-Type and parses JSON, URL-encoded, text, or multipart request bodies."
          ],
          [
            "`readBody`",
            "Required",
            "`(options?: BodyReaderOptions) => Promise<Buffer>`",
            "Reads the bounded raw request body into a Buffer enforcing BodyReaderOptions.maxBytes."
          ],
          [
            "`readJson`",
            "Required",
            "`<T = unknown>(options?: JsonBodyOptions) => Promise<T>`",
            "Streams, enforces size limits, parses JSON, and strips prototype-pollution keys."
          ],
          [
            "`readMultipart`",
            "Required",
            "`(options?: MultipartBodyOptions) => Promise<MultipartData>`",
            "Streams and parses multipart/form-data fields and uploaded files into MultipartData."
          ],
          [
            "`readText`",
            "Required",
            "`(options?: TextBodyOptions) => Promise<string>`",
            "Reads and decodes a text/* payload using header charset or UTF-8 fallback."
          ],
          [
            "`readUrlEncoded`",
            "Required",
            "`<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions) => Promise<T>`",
            "Reads and parses application/x-www-form-urlencoded form fields safely."
          ],
          [
            "`redirect`",
            "Required",
            "`(location: string, init?: HttpResponseInit | number) => HttpResponse`",
            "Creates an HTTP redirect response (302 by default) setting the Location header."
          ],
          [
            "`text`",
            "Required",
            "`(data: string, init?: HttpResponseInit | number) => HttpResponse`",
            "Creates a plain-text HttpResponse (200 by default) with content-type text/plain."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HandlerContext`](#handlercontext) · [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteHandler`](#routehandler) · [`RouteMiddleware`](#routemiddleware)"
    },
    {
      "title": "`RouteDefinitionError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RouteDefinitionError } from \"@rovixjs-internal/router\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Router error thrown for invalid route paths, methods, parameters, duplicate route IDs, invalid router options, invalid controllers, or post-compilation mutations.",
        "**Behavior & Lifecycle:** Always sets code to 'ROVIX_ROUTER_ROUTE_INVALID'.",
        "**Returns:** RouteDefinitionError instance extending RouterError.",
        "**Errors & Edge Cases:** Thrown synchronously during route/controller registration and router construction."
      ],
      "code": {
        "id": "api-http-router-code-137",
        "language": "typescript",
        "filename": "api-http-router-137.ts",
        "content": "export declare class RouteDefinitionError extends RouterError {\n    constructor(message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Validation failure description."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional underlying cause."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter) · [`registerController`](#registercontroller)"
    },
    {
      "title": "`RouteGroupOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteGroupOptions } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options interface for RouteRegistry.group() allowing group-scoped middleware.",
        "**Behavior & Lifecycle:** Group middleware applies to routes registered inside the group and any nested child groups.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-138",
        "language": "typescript",
        "filename": "api-http-router-138.ts",
        "content": "export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest>[] | undefined`",
            "Middleware chain prepended to all routes registered within this app.group(...) block."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteRegistry`](#routeregistry) · [`RouteMiddleware`](#routemiddleware)"
    },
    {
      "title": "`RouteHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteHandler } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Function type for a route endpoint handler receiving HandlerContext and returning an HttpResponse or Promise<HttpResponse>.",
        "**Behavior & Lifecycle:** Serves as the terminal step of a compiled route middleware chain.",
        "**Returns:** HttpResponse | Promise<HttpResponse>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-139",
        "language": "typescript",
        "filename": "api-http-router-139.ts",
        "content": "export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HandlerContext`](#handlercontext) · [`RouteMiddleware`](#routemiddleware) · [`RouteRegistry`](#routeregistry)"
    },
    {
      "title": "`RouteInfo`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteInfo } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Immutable descriptor of a compiled route exposing id, metadata, normalized methods, and normalized path.",
        "**Behavior & Lifecycle:** Exposed via HttpRouter.routes, RouteMatch.route, and RouteContext.route.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-140",
        "language": "typescript",
        "filename": "api-http-router-140.ts",
        "content": "export interface RouteInfo {\n    readonly id: string;\n    readonly metadata: RouteMetadata;\n    readonly methods: readonly string[];\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`id`",
            "Required",
            "`string`",
            "Unique route identifier string for tracing, logging, and diagnostics."
          ],
          [
            "`metadata`",
            "Required",
            "`RouteMetadata`",
            "Frozen RouteMetadata record attached during route definition."
          ],
          [
            "`methods`",
            "Required",
            "`readonly string[]`",
            "HTTP methods handled by this route entry."
          ],
          [
            "`path`",
            "Required",
            "`string`",
            "Normalized full route pattern string (for example \"/api/users/:id\")."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteMetadata`](#routemetadata) · [`RouteMatch`](#routematch) · [`HttpRouter`](#httprouter)"
    },
    {
      "title": "`RouteMatch`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteMatch } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Result shape returned by HttpRouter.match() containing extracted params, normalized pathname, raw queryString, and matched RouteInfo.",
        "**Behavior & Lifecycle:** Returned as a frozen object from router.match() when a route matches.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-141",
        "language": "typescript",
        "filename": "api-http-router-141.ts",
        "content": "export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {\n    readonly params: TParams;\n    readonly pathname: string;\n    readonly queryString: string;\n    readonly route: RouteInfo;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`params`",
            "Required",
            "`TParams`",
            "Decoded dynamic parameter record extracted from URL segments."
          ],
          [
            "`pathname`",
            "Required",
            "`string`",
            "Normalized request URL pathname."
          ],
          [
            "`queryString`",
            "Required",
            "`string`",
            "Raw query string segment without leading '?'."
          ],
          [
            "`route`",
            "Required",
            "`RouteInfo`",
            "Descriptor metadata for the matched compiled route."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpRouter`](#httprouter) · [`RouteInfo`](#routeinfo) · [`RouteParameters`](#routeparameters)"
    },
    {
      "title": "`RouteMetadata`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteMetadata } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Readonly arbitrary key-value metadata record attached to registered routes.",
        "**Behavior & Lifecycle:** Shallow-cloned and frozen onto RouteInfo.metadata during route registration.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-142",
        "language": "typescript",
        "filename": "api-http-router-142.ts",
        "content": "export interface RouteMetadata {\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`[index]`",
            "Index",
            "`[key: string]: unknown`",
            "Arbitrary structured metadata attributes attached at route registration time."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteInfo`](#routeinfo) · [`RouteRegistrationOptions`](#routeregistrationoptions)"
    },
    {
      "title": "`RouteMethodNotAllowedHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteMethodNotAllowedHandler } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Custom 405 handler type receiving HandlerContext and sorted allowedMethods.",
        "**Behavior & Lifecycle:** Wrapped by global router middleware when configured on RouterOptions.methodNotAllowed.",
        "**Returns:** HttpResponse | Promise<HttpResponse>.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-143",
        "language": "typescript",
        "filename": "api-http-router-143.ts",
        "content": "export type RouteMethodNotAllowedHandler<TRequest extends HttpRequest = HttpRequest> = (context: HandlerContext<TRequest>, allowedMethods: readonly string[]) => HttpResponse | Promise<HttpResponse>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RouterOptions`](#routeroptions) · [`createRouter`](#createrouter)"
    },
    {
      "title": "`RouteMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteMiddleware } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias specializing HttpMiddleware for HandlerContext<TRequest, TParams>.",
        "**Behavior & Lifecycle:** Used in router.use(), group middleware, route middleware, and controller middleware.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-144",
        "language": "typescript",
        "filename": "api-http-router-144.ts",
        "content": "export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`HandlerContext`](#handlercontext) · [`RouteRegistry`](#routeregistry)"
    },
    {
      "title": "`RouteParameters`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteParameters } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Readonly dictionary type mapping route parameter names to RouteParameterValue.",
        "**Behavior & Lifecycle:** Created at runtime as a frozen null-prototype object by createParameters.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-145",
        "language": "typescript",
        "filename": "api-http-router-145.ts",
        "content": "export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RouteParameterValue`](#routeparametervalue) · [`ExtractRouteParams`](#extractrouteparams) · [`RouteMatch`](#routematch)"
    },
    {
      "title": "`RouteParameterValue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteParameterValue } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias representing an extracted route parameter value: string | undefined.",
        "**Behavior & Lifecycle:** Used as the value type in RouteParameters.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-146",
        "language": "typescript",
        "filename": "api-http-router-146.ts",
        "content": "export type RouteParameterValue = string | undefined;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RouteParameters`](#routeparameters) · [`ExtractRouteParams`](#extractrouteparams)"
    },
    {
      "title": "`RouteRegistrationOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteRegistrationOptions } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional per-route registration configuration specifying custom id, metadata, and route-level middleware.",
        "**Behavior & Lifecycle:** If id is omitted, defaults to '<SORTED_METHODS.join(\"|\")> <normalizedPath>'.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-147",
        "language": "typescript",
        "filename": "api-http-router-147.ts",
        "content": "export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {\n    readonly id?: string | undefined;\n    readonly metadata?: RouteMetadata | undefined;\n    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`id`",
            "Optional",
            "`string | undefined`",
            "Optional unique identifier overriding generated route IDs."
          ],
          [
            "`metadata`",
            "Optional",
            "`RouteMetadata | undefined`",
            "Static route metadata surfaced via ctx.metadata and ctx.route?.metadata."
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly RouteMiddleware<TRequest, TParams>[] | undefined`",
            "Ordered route-specific middleware chain executed before the route handler."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteRegistry`](#routeregistry) · [`RouteMetadata`](#routemetadata) · [`RouteMiddleware`](#routemiddleware)"
    },
    {
      "title": "`RouteRegistry`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouteRegistry } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Mutable registration interface passed to the createRouter configure callback for declaring middleware, routes, groups, and controllers.",
        "**Behavior & Lifecycle:** Becomes closed as soon as createRouter's configure callback finishes; subsequent calls throw RouteDefinitionError.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-148",
        "language": "typescript",
        "filename": "api-http-router-148.ts",
        "content": "export interface RouteRegistry<TRequest extends HttpRequest = HttpRequest> {\n    all<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    controller(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    group(prefix: string, configure: RouteConfigure<TRequest>): void;\n    group(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>): void;\n    head<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;\n    registerController(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;\n    use(...middleware: readonly (RouteMiddleware<TRequest> | HttpMiddleware<RouteContext<TRequest>>)[]): void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`all`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers a handler matching every standard HTTP method on the given path pattern."
          ],
          [
            "`all`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers a handler matching every standard HTTP method on the given path pattern."
          ],
          [
            "`controller`",
            "Required",
            "`(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>) => void`",
            "Mounts a class controller definition or route callback with shared prefix and middleware."
          ],
          [
            "`delete`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP DELETE route handler with optional per-route middleware and metadata."
          ],
          [
            "`delete`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP DELETE route handler with optional per-route middleware and metadata."
          ],
          [
            "`get`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP GET route handler with optional per-route middleware and metadata."
          ],
          [
            "`get`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP GET route handler with optional per-route middleware and metadata."
          ],
          [
            "`group`",
            "Required",
            "`(prefix: string, configure: RouteConfigure<TRequest>) => void`",
            "Creates a nested route prefix scope sharing common route middleware."
          ],
          [
            "`group`",
            "Required",
            "`(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>) => void`",
            "Creates a nested route prefix scope sharing common route middleware."
          ],
          [
            "`head`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP HEAD route handler explicitly."
          ],
          [
            "`head`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP HEAD route handler explicitly."
          ],
          [
            "`on`",
            "Required",
            "`<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers a handler for one or more explicit HTTP method names."
          ],
          [
            "`on`",
            "Required",
            "`<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers a handler for one or more explicit HTTP method names."
          ],
          [
            "`options`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP OPTIONS route handler explicitly."
          ],
          [
            "`options`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP OPTIONS route handler explicitly."
          ],
          [
            "`patch`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP PATCH route handler with optional per-route middleware and metadata."
          ],
          [
            "`patch`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP PATCH route handler with optional per-route middleware and metadata."
          ],
          [
            "`post`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP POST route handler with optional per-route middleware and metadata."
          ],
          [
            "`post`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP POST route handler with optional per-route middleware and metadata."
          ],
          [
            "`put`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP PUT route handler with optional per-route middleware and metadata."
          ],
          [
            "`put`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void`",
            "Registers an HTTP PUT route handler with optional per-route middleware and metadata."
          ],
          [
            "`registerController`",
            "Required",
            "`(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>) => void`",
            "Registers a ControllerDefinition or controller class directly (equivalent to controller())."
          ],
          [
            "`use`",
            "Required",
            "`(...middleware: readonly (RouteMiddleware<TRequest> | HttpMiddleware<RouteContext<TRequest>>)[]) => void`",
            "Attaches one or more middleware functions across all routes registered in this scope."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createRouter`](#createrouter) · [`RouteGroupOptions`](#routegroupoptions) · [`RouteRegistrationOptions`](#routeregistrationoptions)"
    },
    {
      "title": "`RouteRequestTargetError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RouteRequestTargetError } from \"@rovixjs-internal/router\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Router error thrown when an incoming request URL/target contains malformed percent encoding, unsafe paths, fragments, non-HTTP(S) schemes, or credentials.",
        "**Behavior & Lifecycle:** Sets code to 'ROVIX_ROUTER_REQUEST_TARGET_INVALID'; caught by router.handle() to return 400 Bad Request, but propagates from match() and findAllowedMethods().",
        "**Returns:** RouteRequestTargetError instance extending RouterError.",
        "**Errors & Edge Cases:** Thrown during target parsing on unsafe/malformed URLs."
      ],
      "code": {
        "id": "api-http-router-code-149",
        "language": "typescript",
        "filename": "api-http-router-149.ts",
        "content": "export declare class RouteRequestTargetError extends RouterError {\n    constructor(message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Validation failure description."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional underlying cause."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter)"
    },
    {
      "title": "`RouterError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RouterError } from \"@rovixjs-internal/router\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base error class for all router definition, conflict, and request-target parsing errors.",
        "**Behavior & Lifecycle:** Sets this.name to new.target.name and exposes readonly code.",
        "**Returns:** RouterError instance extending Error.",
        "**Errors & Edge Cases:** Base class for router errors."
      ],
      "code": {
        "id": "api-http-router-code-150",
        "language": "typescript",
        "filename": "api-http-router-150.ts",
        "content": "export declare class RouterError extends Error {\n    readonly code: string;\n    constructor(code: string, message: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "Required",
            "`string`",
            "Stable ROVIX_ROUTER_* error code string."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Human-readable error message."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional underlying cause passed to Error options when defined."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Stable ROVIX_ROUTER_* error code string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RouteDefinitionError`](#routedefinitionerror) · [`RouteConflictError`](#routeconflicterror) · [`RouteRequestTargetError`](#routerequesttargeterror)"
    },
    {
      "title": "`RouterOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RouterOptions } from \"@rovixjs-internal/router\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options interface for createRouter controlling trailing slashes, autoHead, autoOptions, methodNotAllowed, notFound, container, and logger.",
        "**Behavior & Lifecycle:** createRouter defaults trailingSlash='ignore' and leaves autoHead/autoOptions/methodNotAllowed disabled unless enabled; createNodeHttpApplication defaults autoHead to true.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-151",
        "language": "typescript",
        "filename": "api-http-router-151.ts",
        "content": "export interface RouterOptions<TRequest extends HttpRequest = HttpRequest> {\n    readonly autoHead?: boolean | undefined;\n    readonly autoOptions?: boolean | undefined;\n    readonly container?: unknown;\n    readonly logger?: unknown;\n    readonly methodNotAllowed?: boolean | RouteMethodNotAllowedHandler<TRequest> | undefined;\n    readonly notFound?: RouteHandler<TRequest> | undefined;\n    readonly trailingSlash?: \"ignore\" | \"strict\" | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`autoHead`",
            "Optional",
            "`boolean | undefined`",
            "Automatically responds to HEAD requests using matching GET handlers with empty body (default true)."
          ],
          [
            "`autoOptions`",
            "Optional",
            "`boolean | undefined`",
            "Automatically responds to OPTIONS requests with an Allow header when explicit handler is absent."
          ],
          [
            "`container`",
            "Optional",
            "`unknown`",
            "Optional DI container instance passed to controller instantiation."
          ],
          [
            "`logger`",
            "Optional",
            "`unknown`",
            "Optional logger propagated onto RouteContext.logger."
          ],
          [
            "`methodNotAllowed`",
            "Optional",
            "`boolean | RouteMethodNotAllowedHandler<TRequest> | undefined`",
            "Enables 405 Method Not Allowed responses (boolean) or supplies a custom 405 handler."
          ],
          [
            "`notFound`",
            "Optional",
            "`RouteHandler<TRequest> | undefined`",
            "Custom fallback handler invoked when no route matches the request pathname."
          ],
          [
            "`trailingSlash`",
            "Optional",
            "`\"ignore\" | \"strict\" | undefined`",
            "Route matching mode: \"ignore\" normalizes trailing slashes; \"strict\" treats /a and /a/ as distinct."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createRouter`](#createrouter) · [`RouteMethodNotAllowedHandler`](#routemethodnotallowedhandler)"
    },
    {
      "title": "`STANDARD_HTTP_METHODS`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { STANDARD_HTTP_METHODS } from \"@rovixjs-internal/router\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Frozen readonly tuple of the 7 standard HTTP methods registered by RouteRegistry.all(): DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT.",
        "**Behavior & Lifecycle:** Used internally by RouteRegistryImplementation.all().",
        "**Errors & Edge Cases:** None."
      ],
      "code": {
        "id": "api-http-router-code-152",
        "language": "typescript",
        "filename": "api-http-router-152.ts",
        "content": "export declare const STANDARD_HTTP_METHODS: readonly [\"DELETE\", \"GET\", \"HEAD\", \"OPTIONS\", \"PATCH\", \"POST\", \"PUT\"];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`StandardHttpMethod`](#standardhttpmethod) · [`RouteRegistry`](#routeregistry)"
    },
    {
      "title": "`StandardHttpMethod`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StandardHttpMethod } from \"@rovixjs-internal/router\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** String literal union type derived from STANDARD_HTTP_METHODS.",
        "**Behavior & Lifecycle:** Equals 'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'PATCH' | 'POST' | 'PUT'.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-153",
        "language": "typescript",
        "filename": "api-http-router-153.ts",
        "content": "export type StandardHttpMethod = (typeof STANDARD_HTTP_METHODS)[number];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`STANDARD_HTTP_METHODS`](#standardhttpmethods)"
    },
    {
      "title": "`@rovixjs-internal/node`",
      "text": "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104** (**11** canonical, **93** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`BadRequestError`](#badrequesterror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`bodyParser`](#bodyparser)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`BodyParserOptions`](#bodyparseroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`BodyReaderOptions`](#bodyreaderoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ClassConstructor`](#classconstructor)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ConflictError`](#conflicterror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ControllerActionDefinition`](#controlleractiondefinition)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ControllerActionMap`](#controlleractionmap)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ControllerActionOptions`](#controlleractionoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ControllerDefinition`](#controllerdefinition)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ControllerOptions`](#controlleroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`createApplication`](#createapplication)",
            "`const`",
            "Public",
            "Primary developer-facing alias export for createNodeHttpApplication."
          ],
          [
            "[`createBodyParserMiddleware`](#createbodyparsermiddleware)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`createHttpErrorHandler`](#createhttperrorhandler)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`createNodeHttpApplication`](#createnodehttpapplication)",
            "`function`",
            "Public",
            "Creates a lifecycle-managed NodeHttpApplication uniting @rovixjs-internal/core, @rovixjs-internal/router, and createNodeHttpServer."
          ],
          [
            "[`createNodeHttpServer`](#createnodehttpserver)",
            "`function`",
            "Public",
            "Creates a side-effect-free Node.js HTTP server adapter wrapping node:http Server with deterministic state transitions, error containment, and signal-aware shutdown."
          ],
          [
            "[`createRouter`](#createrouter)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FIELDS`](#defaultmaxfields)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_FILES`](#defaultmaxfiles)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`defineController`](#definecontroller)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`empty`](#empty)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`emptyResponse`](#emptyresponse)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ErrorLogEvent`](#errorlogevent)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ExtractParamNames`](#extractparamnames)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ExtractRouteParams`](#extractrouteparams)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`ForbiddenError`](#forbiddenerror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`getCachedBody`](#getcachedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`getStatusTitle`](#getstatustitle)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HandlerContext`](#handlercontext)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`html`](#html)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`htmlResponse`](#htmlresponse)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HttpError`](#httperror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HttpErrorOptions`](#httperroroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HttpResponse`](#httpresponse)",
            "`const`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HttpResponseInit`](#httpresponseinit)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`HttpRouter`](#httprouter)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`InternalServerError`](#internalservererror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isJsonMediaType`](#isjsonmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isMultipartMediaType`](#ismultipartmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isTextMediaType`](#istextmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`isUrlEncodedMediaType`](#isurlencodedmediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`json`](#json)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`JsonBodyOptions`](#jsonbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`jsonResponse`](#jsonresponse)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MethodNotAllowedError`](#methodnotallowederror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartBodyOptions`](#multipartbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartData`](#multipartdata)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartFile`](#multipartfile)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`MultipartOptions`](#multipartoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`NodeHttpApplication`](#nodehttpapplication)",
            "`interface`",
            "Public",
            "Full-stack Node.js application interface extending CoreApplication with server access, compiled router, handle(), listen(), close(), and fluent route/middleware registration."
          ],
          [
            "[`NodeHttpApplicationHttpOptions`](#nodehttpapplicationhttpoptions)",
            "`interface`",
            "Public",
            "HTTP server sub-options interface accepted at NodeHttpApplicationOptions.http."
          ],
          [
            "[`NodeHttpApplicationOptions`](#nodehttpapplicationoptions)",
            "`interface`",
            "Public",
            "Top-level configuration interface for createNodeHttpApplication / createApplication uniting Core lifecycle, DI/features, routing, body parsing, observability, and Node HTTP server options."
          ],
          [
            "[`NodeHttpErrorHandler`](#nodehttperrorhandler)",
            "`type`",
            "Public",
            "Type alias specializing HttpErrorHandler for NodeHttpRequest."
          ],
          [
            "[`NodeHttpHandler`](#nodehttphandler)",
            "`type`",
            "Public",
            "Type alias specializing HttpHandler for NodeHttpRequest."
          ],
          [
            "[`NodeHttpRequest`](#nodehttprequest)",
            "`interface`",
            "Public",
            "HttpRequest extension for Node.js that exposes the underlying IncomingMessage as raw."
          ],
          [
            "[`NodeHttpServerAdapter`](#nodehttpserveradapter)",
            "`interface`",
            "Public",
            "HttpServerAdapter extension for Node.js exposing nativeServer (node:http Server) and listen(override?)."
          ],
          [
            "[`NodeHttpServerOptions`](#nodehttpserveroptions)",
            "`interface`",
            "Public",
            "Options interface extending HttpServerConfigurationInput for configuring createNodeHttpServer."
          ],
          [
            "[`NotFoundError`](#notfounderror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ParseBodyOptions`](#parsebodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ParsedMediaType`](#parsedmediatype)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseMediaType`](#parsemediatype)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseMultipartBuffer`](#parsemultipartbuffer)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseQueryString`](#parsequerystring)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`parseRequestBody`](#parserequestbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`PayloadTooLargeError`](#payloadtoolargeerror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ProblemDetails`](#problemdetails)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readBodyBuffer`](#readbodybuffer)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readJsonBody`](#readjsonbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readMultipartBody`](#readmultipartbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readTextBody`](#readtextbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`readUrlEncodedBody`](#readurlencodedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`redirect`](#redirect)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`redirectResponse`](#redirectresponse)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`registerController`](#registercontroller)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RequestTimeoutError`](#requesttimeouterror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`RouteContext`](#routecontext)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteGroupOptions`](#routegroupoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteHandler`](#routehandler)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteInfo`](#routeinfo)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteMatch`](#routematch)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteMetadata`](#routemetadata)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteMiddleware`](#routemiddleware)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteParameters`](#routeparameters)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteParameterValue`](#routeparametervalue)",
            "`type`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteRegistrationOptions`](#routeregistrationoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouteRegistry`](#routeregistry)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`RouterOptions`](#routeroptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/router`."
          ],
          [
            "[`sanitizeFilename`](#sanitizefilename)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`ServiceUnavailableError`](#serviceunavailableerror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`setCachedBody`](#setcachedbody)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`text`](#text)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`TextBodyOptions`](#textbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`textResponse`](#textresponse)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`TooManyRequestsError`](#toomanyrequestserror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`UnauthorizedError`](#unauthorizederror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`UnprocessableEntityError`](#unprocessableentityerror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`UnsupportedMediaTypeError`](#unsupportedmediatypeerror)",
            "`class`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`UrlEncodedBodyOptions`](#urlencodedbodyoptions)",
            "`interface`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ],
          [
            "[`validateMultipartBoundary`](#validatemultipartboundary)",
            "`function`",
            "Re-export",
            "Re-exported from `@rovixjs-internal/http`."
          ]
        ]
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "**Re-exports from Upstream Packages (93):** `@rovixjs-internal/node` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitions here."
      }
    },
    {
      "title": "`createApplication`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createApplication } from \"@rovixjs-internal/node\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Primary developer-facing alias export for createNodeHttpApplication.",
        "**Behavior & Lifecycle:** Identical function reference to createNodeHttpApplication.",
        "**Returns:** Frozen NodeHttpApplication<T>.",
        "**Errors & Edge Cases:** Identical to createNodeHttpApplication."
      ],
      "code": {
        "id": "api-http-router-code-154",
        "language": "typescript",
        "filename": "api-http-router-154.ts",
        "content": "export declare const createApplication: typeof createNodeHttpApplication;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-155",
        "language": "typescript",
        "filename": "api-http-router-155.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication({ http: { port: 0 } });\napp.get(\"/ping\", (ctx) => ctx.text(\"pong\"));\nawait app.initialize();\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`NodeHttpApplication`](#nodehttpapplication) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions)"
    },
    {
      "title": "`createNodeHttpApplication`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createNodeHttpApplication } from \"@rovixjs-internal/node\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a lifecycle-managed NodeHttpApplication uniting @rovixjs-internal/core, @rovixjs-internal/router, and createNodeHttpServer.",
        "**Behavior & Lifecycle:** compileAppRouter mounts middleware in order: options.observability -> options.bodyParser (if true/object) -> app.use() -> options.routes & fluent app routes -> Core feature routes. Custom options.handler bypasses router/bodyParser/observability during dispatchHandler (used by server and app.handle()). app.handle(req) invokes dispatchHandler directly without NodeHttpServer's error boundary (errors reject directly instead of becoming RFC 7807 Problem Details). listen(port?, host?) initializes Core (compiling router, calling options.initialize, registering 'http:node-server' resource, calling server.listen) when state === 'created'. app.controller forwards application.container, whereas app.group(prefix, g => g.controller(...)) does not.",
        "**Returns:** Frozen NodeHttpApplication<T> in Core state 'created'.",
        "**Errors & Edge Cases:** Fluent registration methods throw LifecycleStateError ('ROVIX_CORE_INVALID_LIFECYCLE_STATE') if state !== 'created'; initialize()/listen() throw ApplicationInitializationError or Core/Router/Http errors; server configuration validated via createNodeHttpServer."
      ],
      "code": {
        "id": "api-http-router-code-156",
        "language": "typescript",
        "filename": "api-http-router-156.ts",
        "content": "export declare function createNodeHttpApplication<T = unknown>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`NodeHttpApplicationOptions<T>`",
            "Optional NodeHttpApplicationOptions<T> (defaults to {}; configuration defaults to pass-through object; router.autoHead defaults to true; http.handleRequestError defaults to createHttpErrorHandler with NODE_ENV)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-157",
        "language": "typescript",
        "filename": "api-http-router-157.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\n\nconst app = createNodeHttpApplication({ http: { port: 0 } });\napp.get(\"/health\", (ctx) => ctx.json({ status: \"ok\" }));\nconst addr = await app.listen();\nconsole.log(addr.host, addr.port);\nawait app.shutdown();",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createApplication`](#createapplication) · [`NodeHttpApplication`](#nodehttpapplication) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions) · [`createNodeHttpServer`](#createnodehttpserver) · [`createRouter`](#createrouter)"
    },
    {
      "title": "`createNodeHttpServer`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createNodeHttpServer } from \"@rovixjs-internal/node\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a side-effect-free Node.js HTTP server adapter wrapping node:http Server with deterministic state transitions, error containment, and signal-aware shutdown.",
        "**Behavior & Lifecycle:** Socket creation waits until listen(); listen(override?) coalesces concurrent calls and resolves OS-assigned HttpServerAddress. Per-request #serve creates frozen NodeHttpRequest with AbortController wired to request 'aborted' and premature response 'close', executes handler inside try/catch falling back to onError + handleRequestError or 500 text, strips body for HEAD, and validates statusCode in 100..999. close(signal?) stops accepting connections via server.close() and calls closeAllConnections() if signal aborts.",
        "**Returns:** NodeHttpServerAdapter initially in state 'idle'.",
        "**Errors & Edge Cases:** Constructor/listen() throw/reject HttpServerConfigurationError on invalid host/port; listen() rejects HttpServerStateError if not idle, or HttpServerStartupError on bind failure; close() rejects HttpServerShutdownError on close failure; invalid statusCode throws HttpResponseError inside #serve (converted to 500 or response.destroy)."
      ],
      "code": {
        "id": "api-http-router-code-158",
        "language": "typescript",
        "filename": "api-http-router-158.ts",
        "content": "export declare function createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`NodeHttpServerOptions`",
            "NodeHttpServerOptions specifying handler and optional host (default '127.0.0.1'), port (default 3000), handleRequestError, and onError."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-http-router-code-159",
        "language": "typescript",
        "filename": "api-http-router-159.ts",
        "content": "import { HttpResponse, createNodeHttpServer } from \"@rovixjs-internal/node\";\n\nconst server = createNodeHttpServer({\n  host: \"127.0.0.1\",\n  port: 0,\n  handler: (req) => HttpResponse.json({ url: req.url }),\n});\nconst addr = await server.listen();\nconsole.log(addr.port);\nawait server.close();",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`NodeHttpServerAdapter`](#nodehttpserveradapter) · [`NodeHttpServerOptions`](#nodehttpserveroptions) · [`HttpResponseError`](#httpresponseerror) · [`HttpServerStartupError`](#httpserverstartuperror) · [`HttpServerShutdownError`](#httpservershutdownerror)"
    },
    {
      "title": "`NodeHttpApplication`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpApplication } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Full-stack Node.js application interface extending CoreApplication with server access, compiled router, handle(), listen(), close(), and fluent route/middleware registration.",
        "**Behavior & Lifecycle:** Fluent methods (use, all, get, post, put, patch, delete, head, options, on, group, controller, registerController) return this and mutate registration queues only while state === 'created'.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-160",
        "language": "typescript",
        "filename": "api-http-router-160.ts",
        "content": "export interface NodeHttpApplication<T = unknown> extends CoreApplication<T> {\n    readonly address: HttpServerAddress | undefined;\n    readonly router: HttpRouter<NodeHttpRequest>;\n    readonly server: NodeHttpServerAdapter;\n    close(signal?: AbortSignal): Promise<void>;\n    handle(request: NodeHttpRequest): Promise<HttpResponse>;\n    listen(port?: number, host?: string): Promise<HttpServerAddress>;\n    use(...middleware: readonly (RouteMiddleware<NodeHttpRequest> | HttpMiddleware<RouteContext<NodeHttpRequest>>)[]): this;\n    all<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    controller(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;\n    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    get<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    group(prefix: string, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;\n    group(prefix: string, options: RouteGroupOptions<NodeHttpRequest>, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;\n    head<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    options<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    post<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    put<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;\n    registerController(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`address`",
            "Required",
            "`HttpServerAddress | undefined`",
            "Current bound HttpServerAddress once listening, or undefined before listen()/initialize()."
          ],
          [
            "`router`",
            "Required",
            "`HttpRouter<NodeHttpRequest>`",
            "Underlying compiled HttpRouter instance used for route dispatch and testing."
          ],
          [
            "`server`",
            "Required",
            "`NodeHttpServerAdapter`",
            "Managed NodeHttpServerAdapter wrapping Node's native http.Server."
          ],
          [
            "`close`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void>`",
            "Gracefully drains connections and disposes Core lifecycle resources."
          ],
          [
            "`handle`",
            "Required",
            "`(request: NodeHttpRequest) => Promise<HttpResponse>`",
            "Executes an in-memory NodeHttpRequest through middleware and router without opening TCP sockets."
          ],
          [
            "`listen`",
            "Required",
            "`(port?: number, host?: string) => Promise<HttpServerAddress>`",
            "Initializes the Core application, binds Node HTTP server on (port, host), and resolves address."
          ],
          [
            "`use`",
            "Required",
            "`(...middleware: readonly (RouteMiddleware<NodeHttpRequest> | HttpMiddleware<RouteContext<NodeHttpRequest>>)[]) => this`",
            "Attaches one or more middleware functions across all routes registered in this scope."
          ],
          [
            "`all`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers a handler matching every standard HTTP method on the given path pattern."
          ],
          [
            "`all`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers a handler matching every standard HTTP method on the given path pattern."
          ],
          [
            "`controller`",
            "Required",
            "`(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>) => this`",
            "Mounts a class controller definition or route callback with shared prefix and middleware."
          ],
          [
            "`delete`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP DELETE route handler with optional per-route middleware and metadata."
          ],
          [
            "`delete`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP DELETE route handler with optional per-route middleware and metadata."
          ],
          [
            "`get`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP GET route handler with optional per-route middleware and metadata."
          ],
          [
            "`get`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP GET route handler with optional per-route middleware and metadata."
          ],
          [
            "`group`",
            "Required",
            "`(prefix: string, configure: (routes: RouteRegistry<NodeHttpRequest>) => void) => this`",
            "Creates a nested route prefix scope sharing common route middleware."
          ],
          [
            "`group`",
            "Required",
            "`(prefix: string, options: RouteGroupOptions<NodeHttpRequest>, configure: (routes: RouteRegistry<NodeHttpRequest>) => void) => this`",
            "Creates a nested route prefix scope sharing common route middleware."
          ],
          [
            "`head`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP HEAD route handler explicitly."
          ],
          [
            "`head`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP HEAD route handler explicitly."
          ],
          [
            "`on`",
            "Required",
            "`<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers a handler for one or more explicit HTTP method names."
          ],
          [
            "`on`",
            "Required",
            "`<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers a handler for one or more explicit HTTP method names."
          ],
          [
            "`options`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP OPTIONS route handler explicitly."
          ],
          [
            "`options`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP OPTIONS route handler explicitly."
          ],
          [
            "`patch`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP PATCH route handler with optional per-route middleware and metadata."
          ],
          [
            "`patch`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP PATCH route handler with optional per-route middleware and metadata."
          ],
          [
            "`post`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP POST route handler with optional per-route middleware and metadata."
          ],
          [
            "`post`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP POST route handler with optional per-route middleware and metadata."
          ],
          [
            "`put`",
            "Required",
            "`<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP PUT route handler with optional per-route middleware and metadata."
          ],
          [
            "`put`",
            "Required",
            "`<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this`",
            "Registers an HTTP PUT route handler with optional per-route middleware and metadata."
          ],
          [
            "`registerController`",
            "Required",
            "`(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>) => this`",
            "Registers a ControllerDefinition or controller class directly (equivalent to controller())."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`createApplication`](#createapplication) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)"
    },
    {
      "title": "`NodeHttpApplicationHttpOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpApplicationHttpOptions } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HTTP server sub-options interface accepted at NodeHttpApplicationOptions.http.",
        "**Behavior & Lifecycle:** Configures host, port, handleRequestError (defaults to createHttpErrorHandler), and onError.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-161",
        "language": "typescript",
        "filename": "api-http-router-161.ts",
        "content": "export interface NodeHttpApplicationHttpOptions extends HttpServerConfigurationInput {\n    readonly handleRequestError?: NodeHttpErrorHandler | undefined;\n    readonly onError?: ((cause: unknown) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`handleRequestError`",
            "Optional",
            "`NodeHttpErrorHandler | undefined`",
            "Custom RFC 7807 HTTP error handler created with createHttpErrorHandler."
          ],
          [
            "`onError`",
            "Optional",
            "`((cause: unknown) => void) | undefined`",
            "Low-level fallback error callback invoked if request error formatting itself throws."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions) · [`NodeHttpServerOptions`](#nodehttpserveroptions)"
    },
    {
      "title": "`NodeHttpApplicationOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpApplicationOptions } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Top-level configuration interface for createNodeHttpApplication / createApplication uniting Core lifecycle, DI/features, routing, body parsing, observability, and Node HTTP server options.",
        "**Behavior & Lifecycle:** All fields optional; providing handler bypasses internal router compilation during request dispatch; observability expects an HttpMiddleware function (not a boolean); bodyParser accepts boolean or BodyParserOptions.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-162",
        "language": "typescript",
        "filename": "api-http-router-162.ts",
        "content": "export interface NodeHttpApplicationOptions<T = unknown> {\n    readonly bodyParser?: boolean | BodyParserOptions | undefined;\n    readonly configuration?: ConfigurationDefinition<T> | undefined;\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly handler?: NodeHttpHandler | undefined;\n    readonly http?: NodeHttpApplicationHttpOptions | undefined;\n    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;\n    readonly logger?: CoreLogger | undefined;\n    readonly observability?: HttpMiddleware<RouteContext<NodeHttpRequest>> | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n    readonly rollbackTimeoutMs?: number | undefined;\n    readonly router?: RouterOptions<NodeHttpRequest> | undefined;\n    readonly routes?: ((routes: RouteRegistry<NodeHttpRequest>) => void) | undefined;\n    readonly shutdownTimeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`bodyParser`",
            "Optional",
            "`boolean | BodyParserOptions | undefined`",
            "Enables automatic pre-parsing middleware globally (boolean or BodyParserOptions)."
          ],
          [
            "`configuration`",
            "Optional",
            "`ConfigurationDefinition<T> | undefined`",
            "Optional startup ConfigurationDefinition validated and frozen before sockets open."
          ],
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`",
            "Ordered array of FeatureDefinition modules registered into the DI container and router."
          ],
          [
            "`handler`",
            "Optional",
            "`NodeHttpHandler | undefined`",
            "Optional custom low-level NodeHttpHandler replacing built-in router dispatch."
          ],
          [
            "`http`",
            "Optional",
            "`NodeHttpApplicationHttpOptions | undefined`",
            "Error handling options applied to incoming Node HTTP requests."
          ],
          [
            "`initialize`",
            "Optional",
            "`((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined`",
            "Async/sync hook running during initialize() with container access and resource registration."
          ],
          [
            "`logger`",
            "Optional",
            "`CoreLogger | undefined`",
            "CoreLogger instance reporting container, feature, and lifecycle events."
          ],
          [
            "`observability`",
            "Optional",
            "`HttpMiddleware<RouteContext<NodeHttpRequest>> | undefined`",
            "Telemetry middleware mounted around requests (e.g. observability(manager))."
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`",
            "Test or runtime ApplicationOverride entries replacing tokens or disabling features."
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`",
            "Top-level class constructors or ProviderDefinition items registered into DI."
          ],
          [
            "`rollbackTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Maximum milliseconds awaited during startup failure rollback (default 10_000)."
          ],
          [
            "`router`",
            "Optional",
            "`RouterOptions<NodeHttpRequest> | undefined`",
            "RouterOptions forwarded to createRouter() when constructing built-in router dispatch."
          ],
          [
            "`routes`",
            "Optional",
            "`((routes: RouteRegistry<NodeHttpRequest>) => void) | undefined`",
            "Callback registering top-level routes cleanly at application creation time."
          ],
          [
            "`shutdownTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Maximum milliseconds awaited during graceful shutdown disposal (default 10_000)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`createApplication`](#createapplication) · [`NodeHttpApplication`](#nodehttpapplication)"
    },
    {
      "title": "`NodeHttpErrorHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpErrorHandler } from \"@rovixjs-internal/node\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias specializing HttpErrorHandler for NodeHttpRequest.",
        "**Behavior & Lifecycle:** Accepted as handleRequestError in NodeHttpServerOptions and NodeHttpApplicationHttpOptions.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-163",
        "language": "typescript",
        "filename": "api-http-router-163.ts",
        "content": "export type NodeHttpErrorHandler = HttpErrorHandler<NodeHttpRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpErrorHandler`](#httperrorhandler) · [`NodeHttpRequest`](#nodehttprequest) · [`createHttpErrorHandler`](#createhttperrorhandler)"
    },
    {
      "title": "`NodeHttpHandler`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpHandler } from \"@rovixjs-internal/node\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type alias specializing HttpHandler for NodeHttpRequest.",
        "**Behavior & Lifecycle:** Accepted as NodeHttpServerOptions.handler and NodeHttpApplicationOptions.handler.",
        "**Errors & Edge Cases:** None (compile-time TypeScript type)."
      ],
      "code": {
        "id": "api-http-router-code-164",
        "language": "typescript",
        "filename": "api-http-router-164.ts",
        "content": "export type NodeHttpHandler = HttpHandler<NodeHttpRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`HttpHandler`](#httphandler) · [`NodeHttpRequest`](#nodehttprequest) · [`NodeHttpServerOptions`](#nodehttpserveroptions)"
    },
    {
      "title": "`NodeHttpRequest`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpRequest } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpRequest extension for Node.js that exposes the underlying IncomingMessage as raw.",
        "**Behavior & Lifecycle:** Constructed as a frozen object per incoming request inside NodeHttpServerImplementation.#serve.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-165",
        "language": "typescript",
        "filename": "api-http-router-165.ts",
        "content": "export interface NodeHttpRequest extends HttpRequest {\n    readonly raw: IncomingMessage;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`raw`",
            "Required",
            "`IncomingMessage`",
            "Native Node.js http.IncomingMessage stream backing this request."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpRequest`](#httprequest) · [`NodeHttpHandler`](#nodehttphandler) · [`createNodeHttpServer`](#createnodehttpserver)"
    },
    {
      "title": "`NodeHttpServerAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpServerAdapter } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HttpServerAdapter extension for Node.js exposing nativeServer (node:http Server) and listen(override?).",
        "**Behavior & Lifecycle:** Returned by createNodeHttpServer and exposed at app.server.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-166",
        "language": "typescript",
        "filename": "api-http-router-166.ts",
        "content": "export interface NodeHttpServerAdapter extends HttpServerAdapter {\n    readonly nativeServer: Server;\n    listen(override?: HttpServerConfigurationInput): Promise<HttpServerAddress>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`nativeServer`",
            "Required",
            "`Server`",
            "Underlying Node.js http.Server instance created for this adapter."
          ],
          [
            "`listen`",
            "Required",
            "`(override?: HttpServerConfigurationInput) => Promise<HttpServerAddress>`",
            "Starts the Node HTTP server with optional host/port overrides and resolves bound HttpServerAddress."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`createNodeHttpServer`](#createnodehttpserver) · [`NodeHttpApplication`](#nodehttpapplication)"
    },
    {
      "title": "`NodeHttpServerOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { NodeHttpServerOptions } from \"@rovixjs-internal/node\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options interface extending HttpServerConfigurationInput for configuring createNodeHttpServer.",
        "**Behavior & Lifecycle:** Requires handler; optionally sets host, port, handleRequestError, and onError diagnostic hook.",
        "**Errors & Edge Cases:** None (compile-time TypeScript interface)."
      ],
      "code": {
        "id": "api-http-router-code-167",
        "language": "typescript",
        "filename": "api-http-router-167.ts",
        "content": "export interface NodeHttpServerOptions extends HttpServerConfigurationInput {\n    readonly handleRequestError?: NodeHttpErrorHandler | undefined;\n    readonly handler: NodeHttpHandler;\n    readonly onError?: ((cause: unknown) => void) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`handleRequestError`",
            "Optional",
            "`NodeHttpErrorHandler | undefined`",
            "Structured error handler translating uncaught request errors into HttpResponse payloads."
          ],
          [
            "`handler`",
            "Required",
            "`NodeHttpHandler`",
            "Required NodeHttpHandler processing each normalized NodeHttpRequest."
          ],
          [
            "`onError`",
            "Optional",
            "`((cause: unknown) => void) | undefined`",
            "Transport-level fallback error observer invoked on unexpected socket or serialization errors."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createNodeHttpServer`](#createnodehttpserver) · [`NodeHttpHandler`](#nodehttphandler) · [`NodeHttpErrorHandler`](#nodehttperrorhandler)"
    }
  ]
};

export default doc;
