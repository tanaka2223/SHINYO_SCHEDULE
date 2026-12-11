addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("year"),"onfocus",AllSelText);
	return true;
};