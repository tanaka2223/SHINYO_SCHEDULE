addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("issued_to"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("access_key"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("certification_cd1"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("certification_cd2"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("new_logical_terminal"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_in"),"onfocus",AllSelText);
	return true;
};