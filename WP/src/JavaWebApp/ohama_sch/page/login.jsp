<%@ page
contentType="text/html; charset=Windows-31J"
import="java.io.*"
import="java.net.*"
import="java.util.*"
import="org.apache.commons.lang.*"
import="org.apache.commons.collections.*"
import="org.apache.commons.logging.*"
import="org.apache.oro.text.perl.Perl5Util"
import="jp.co.canon_soft.wp.runtime.*"
import="jp.co.canon_soft.wp.runtime.util.*"
import="jp.co.canon_soft.wp.runtime.auth.*"
import="jp.co.canon_soft.wp.runtime.wf.*"
import="jp.co.canon_soft.wp.runtime.wf.auth.*"
import="jp.co.canon_soft.wp.runtime.MessageResourcesProperties"
%><%-- @ page isErrorPage="true"
--%>
<%@ taglib uri="/WEB-INF/wp-html.tld" prefix="wphtml" %>
<% 
try {
  if(jp.co.canon_soft.wp.runtime.RuntimeConfig.getConfig().getBoolean("security.cacheControl.nostore", false))
    response.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0, post-check=0, pre-check=0");
} catch (Exception ignore) {}
%>
<%!
	/** ログオブジェクト */
	private static Log log = LogFactory.getLog("jp.co.canon_soft.wp.runtime.auth");

	private static final int MSGTYPE_UNKNOWN = 0;
	private static final int MSGTYPE_INFO = 1;
	private static final int MSGTYPE_WARN = 2;
	private static final int MSGTYPE_ERR  = 3;

	private static AuthHelper authHelper = new AuthHelper(); // データをキャッシュするためstaticであること。

	// HTMLユーティリティ　------------------------------------------
	/**
	 *
	 */
	private static String selected(Object o1, Object o2) {
		return o1.equals(o2)?"selected":"";
	}
	private static String checked(Object o1, Object o2) {
		return o1.equals(o2)?"checked":"";
	}
	private static String trim(Object o) {
		if (o==null) {
			return "";
		}
		if (o instanceof String) {
			return StringUtils.trim((String)o);
		}
		return o.toString();
	}
%><%
	//--------------------------------------------------------------------------
	// サーブレットメイン

	// メッセージを取得
	Context context = Context.getCurrentContext();
	String lang = request.getLocale().getLanguage();
	if (context == null) {
	} else {
			lang = context.getLanguage();
	}
	String[] langShort = new String[] {};
	langShort = lang.split(Context.LANGUAGE_DELIM);

	String doRedraw = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.doredraw");
	String createRequest = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.cannotcreaterequest");
	String serverError = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.servererror");
	String sending = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.sending");
	String nowSending = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.nowsending");
	String sendError = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.sendingerror");
	String chgReset = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.chgreset");
	String checking = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.checking");
	String needInfoPrint = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.needinfoprint");
	String needInfoLink = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.needinfolink");
	String buildSuggest = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.buildsuggest");
	String getSuggest = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.getsuggest");
	String suggestLimitMsg = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.msg.suggestLimitMsg");
	String loginMsgRequired = MessageResourcesProperties.getConfig().getRawMessage("system.login.msg.required");
	String selectInsertLocation = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.err.selectInsertLocation");
	String inputhistoryReset = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.inputhistoryReset");
	String askingFailServerError = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.askingFailServerError");
	String askingFail = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.askingFail");
	String trashViewTitle = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.trashViewTitle");
	String resetHistoryTitle = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.resetHistoryTitle");
	String windowMinimizeTitle = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.windowMinimizeTitle");
	String retypeMessage = MessageResourcesProperties.getConfig().getFormatMessageJsEscape("system.chatbot.retypeMessage");

	AuthResult authResult = authHelper.execAuth(config.getServletContext(), request, response, session, out);
	if (authResult == null) {
		return;
	}
	ExtendedProperties loginConf = authResult.getLoginConf();
	String msg = authResult.getMsg();
	int msgType = authResult.getMsgType();
	String title = authResult.getTitle();
	String dest = authResult.getDest();

	String ctxPath = request.getContextPath();

%><%-- ===表示部 ================================================
		value の値は trim 扱い
--%>
<% 
final String _cacheBusting = jp.co.canon_soft.wp.runtime.app._CacheBustingValue.getCacheBustingValue();
final String _global_user_css = "_global_user.css" + _cacheBusting;
%>
<%
String _login_css = "login.css" + _cacheBusting;
%>
<!DOCTYPE html>
<html>
<head>
		<meta charset="Shift_JIS">
<%@ include file="/WEB-INF/page/metatags_html5.include" %>		
		<title>LOGIN</title>
<script type="text/javascript">
<!--
	var _globalMsgObject =
	{
		"doRedraw" : "<%=doRedraw%>" ,
		"createRequest" : "<%=createRequest%>" ,
		"serverError" : "<%=serverError%>" ,
		"sending" : "<%=sending%>" ,
		"nowSending" : "<%=nowSending%>" ,
		"sendError" : "<%=sendError%>" ,
		"chgReset" : "<%=chgReset%>" ,
		"checking" : "<%=checking%>" ,
		"needInfoPrint" : "<%=needInfoPrint%>" ,
		"needInfoLink" : "<%=needInfoLink%>" ,
		"buildSuggest" : "<%=buildSuggest%>" ,
		"getSuggest" : "<%=getSuggest%>" ,
		"suggestLimitMsg" : "<%=suggestLimitMsg%>",
		"selectInsertLocation" : "<%=selectInsertLocation%>",
		"inputhistoryReset" : "<%=inputhistoryReset%>",
		"askingFailServerError" : "<%=askingFailServerError%>",
		"askingFail" : "<%=askingFail%>",
		"trashViewTitle" : "<%=trashViewTitle%>",
		"resetHistoryTitle" : "<%=resetHistoryTitle%>",
		"windowMinimizeTitle" : "<%=windowMinimizeTitle%>",
		"retypeMessage" : "<%=retypeMessage%>"
	};
//-->
</script>
	<script src="<%= ctxPath %>/script/global.js<%= _cacheBusting %>" charset="UTF-8"></script>
	<link rel="stylesheet" type="text/css" href="<%= ctxPath %>/style/global.css<%= _cacheBusting %>">
	<link rel="stylesheet" type="text/css" href="<%= ctxPath %>/style/body_global.css<%= _cacheBusting %>">
	<wphtml:customCss styleSheetName="<%= _login_css %>"/>
	<wphtml:customCss styleSheetName="<%= _global_user_css %>"/>
	<link rel="stylesheet" type="text/css" href="<%= ctxPath %>/style/fontawesome/css/font-awesome.min.css<%= _cacheBusting %>">

<script>
<!--
if (window.top!=window) {
	window.top.document.location.replace(window.document.location.href);
}
function disableSubmitButton() {
	var button = document.getElementById("submit");
	button.disabled = true;
}
//-->
</script>
</head>
<body onLoad="event_onLoad()">
<jsp:include page="/page/_HEADER_login.jsp"/>
<section id="container">
<form action="<%= loginConf.getString("page",ctxPath+"/page/login.jsp") %>" method="POST" target="_self" onsubmit="disableSubmitButton()">
	<input type="hidden" name="action" value="dologin"/>
	<input type="hidden" name="dest" value="<%= trim(dest) %>"/>
<%
	String msgArea = null;
	String msgIcon = null;
	String msgText = null;
	switch(msgType) {
	case MSGTYPE_INFO:
		msgArea = "info";
		msgIcon = "info-icon";
		msgText = "info-text";
		break;
	case MSGTYPE_WARN:
		msgArea = "warn";
		msgIcon = "warn-icon";
		msgText = "warn-text";
		break;
	case MSGTYPE_ERR:
		msgArea = "errors";
		msgIcon = "errors-icon";
		msgText = "errors-text";
		break;
	default:
		break;
	}
%>
<table>
<%
	String focusFieldName = null;
	for(Iterator i=loginConf.getVector("field").iterator(); i.hasNext(); ) {
		String name = (String)i.next();
		String paramName = "field."+name+".value";
		String label = loginConf.getString("field."+name+".label");
		String type = loginConf.getString("field."+name+".type","text");
		String maxlength = loginConf.getString("field."+name+".maxlength","30");
		String value = trim(loginConf.getString(paramName,""));
		int max = 0;
		try{
		   max = Integer.parseInt(maxlength);
		} catch(NumberFormatException e) {
		   max = 30;
		   maxlength = "30";
		}
		if(value.length() > max) {
		    value = StringUtils.substring(value,0,max);
		}

		//値にカンマが入っている可能性があるため
		String options = StringUtils.join(loginConf.getStringArray("field."+name+".options"),",");
		Map optMap = new DynamicValue(loginConf).getMap(options);
%>

<%	} //end for field Keys %>
<tr><td colspan="2">


	<input id="submit" class="action" type="submit" value="login" />


</td></tr>
<script type="text/javascript">
    function autoClickMyButton() {
        var button = document.getElementById("submit");
        if (button) {
            button.click();
        }
    }

    setTimeout(autoClickMyButton, 0);
</script>
</table>
	<input type="hidden" name="_timezoneOffset" value="">
</form>
<jsp:include page="/page/_FOOTER_login.jsp"/>

</section>
</body>
</html>
