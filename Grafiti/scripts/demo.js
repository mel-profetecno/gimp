var Demo = (function()
{
	return {
		bind: function()
		{
			var pin = $('[class=pin]');
			
			pin.css(
			{
				marginLeft: (-pin.width()-40)/2
			}).animate(
			{
				top:0
			},1000);
			
			$('[data-tabs]').zozoTabs(
			{
				position: 		"top-left",
                theme: 			"orange",
                rounded:	 	false,
                shadows: 		true,
                size: 			"large",
                orientation: 	"horizontal",
                responsive: 	true,
                defaultTab: 	"tab1",
                style: 			"underlined",
                responsiveDelay: 100,
                animation: 
                {
                    easing: 	"easeInOutExpo",
                    duration: 	400,
                    effects: 	"slideH",
                    type: 		"css"
                },
                select: function()
                {
                	alert(1);
                }
			});
		}
	}
})()