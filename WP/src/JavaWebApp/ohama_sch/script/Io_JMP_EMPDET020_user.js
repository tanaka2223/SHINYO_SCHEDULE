addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("mail_address"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("password"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_in"),"onfocus",AllSelText);
	return true;
};

//ドメインがリストに無いものの場合を考慮して、HTMLを動的に生成して書き換える
/*var select_domain = document.getElementById("siddomain");
var selected = select_domain.options[select_domain.selectedIndex];

//selected属性が付与されているoption要素を書き換え
select_domain.options[select_domain.selectedIndex].innerHTML = selected.value*/