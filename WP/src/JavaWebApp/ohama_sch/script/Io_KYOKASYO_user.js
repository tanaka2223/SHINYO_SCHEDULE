addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("kanri_no"),"onfocus",AllSelText);
	return true;
};
