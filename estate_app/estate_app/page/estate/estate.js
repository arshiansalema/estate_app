frappe.pages['estate'].on_page_load = function (wrapper) {
  new MyPage(wrapper);
};

frappe.estate_app_page = {
  body: `
    <div class="widget-group ">
				<div class="widget-group-head">
					
					<div class="widget-group-control"></div>
				</div>
				<div class="widget-group-body grid-col-3"><div class="widget number-widget-box" data-widget-name="Total Active Items">
			<div class="widget-head">
				<div class="widget-label">
					<div class="widget-title text-danger"><span class="ellipsis" title="Total Active Items">Total Porperty Sales</span></div>
					<div class="widget-subtitle"></div>
				</div>
				<div class="widget-control"><div class="card-actions dropdown pull-right">
				<a data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
				...
				</a>
				<ul class="dropdown-menu" style="max-height: 300px; overflow-y: auto;">
					<li class="dropdown-item">
									<a data-action="action-refresh" id="refresh-total">Refresh</a>
								</li><li class="dropdown-item">
									<a data-action="action-edit">Edit</a>
								</li>
				</ul>
			</div></div>
			</div>
			<div class="widget-body"><div class="widget-content">
			<div class="number" id="total-price">1</div>
			</div></div>
			<div class="widget-footer"></div>
		</div><div class="widget number-widget-box" data-widget-name="Total Warehouses">
			<div class="widget-head">
				<div class="widget-label">
					<div class="widget-title"><span class="ellipsis" title="Total Warehouses">Total Warehouses</span></div>
					<div class="widget-subtitle"></div>
				</div>
				<div class="widget-control"><div class="card-actions dropdown pull-right">
				<a data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
				...
				</a>
				<ul class="dropdown-menu" style="max-height: 300px; overflow-y: auto;">
					<li class="dropdown-item">
									<a data-action="action-refresh">Refresh</a>
								</li><li class="dropdown-item">
									<a data-action="action-edit">Edit</a>
								</li>
				</ul>
			</div></div>
			</div>
			<div class="widget-body"><div class="widget-content">
			<div class="number">5</div>
			<div class="card-stats grey-stat">
				<span class="percentage-stat-area">
					 0  % since last month
				</span>
			</div></div></div>
			<div class="widget-footer"></div>
		</div><div class="widget number-widget-box" data-widget-name="Total Stock Value">
			<div class="widget-head">
				<div class="widget-label">
					<div class="widget-title"><span class="ellipsis" title="Total Stock Value">Total Stock Value</span></div>
					<div class="widget-subtitle"></div>
				</div>
				<div class="widget-control"><div class="card-actions dropdown pull-right">
				<a data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
				...
				</a>
				<ul class="dropdown-menu" style="max-height: 300px; overflow-y: auto;">
					<li class="dropdown-item">
									<a data-action="action-refresh">Refresh</a>
								</li><li class="dropdown-item">
									<a data-action="action-edit">Edit</a>
								</li>
				</ul>
			</div></div>
			</div>
			<div class="widget-body"><div class="widget-content">
			<div class="number">0 </div>
			</div></div>
			<div class="widget-footer"></div>
		</div></div>
			</div>
			<div id="frost-chart"></div>
  `
};

var MyPage = Class.extend({
  init: function (wrapper) {
    this.page = frappe.ui.make_app_page({
      parent: wrapper,
      title: 'Estate Home',
      single_column: true
    });
    this.make();
  },

  make: function () {

    let total = function () {
        frappe.call({
            method: "estate_app.estate_app.page.estate.estate.get_total_price",
            callback: function (r) {
                if (r.message) {
                    $("#total-price").text("₹ " + r.message);
                }
            }
        });
    };

	let status = function () {
        frappe.call({
            method: "estate_app.estate_app.page.estate.estate.get_total_price",
            callback: function (r) {
                if (r.message) {
                    // $("#total-price").text("₹ " + r.message);
                }
            }
        });
    };

	let page_chart = function () {
  frappe.call({
    method: "estate_app.estate_app.page.estate.estate.get_sales_by_status",
    callback: function (r) {
      const payload = r.message || {};
      const labels = payload.labels || [];
      const values = payload.values || [];

      $("#frost-chart").empty();

      const data = {
        labels: labels,
        datasets: [
          {
            name: "Total Sales",
            chartType: "bar",
            values: values
          }
        ]
      };

      const chart = new frappe.Chart("#frost-chart", {
        title: "Property Sales by Status",
        data: data,
        type: "bar",
        height: 300,
        tooltipOptions: {
          formatTooltipY: (d) =>
            frappe.format(d, { fieldtype: "Currency", options: "INR" })
        }
      });

      // optional export (only if you really need it)
      // chart.export();
    }
  });
};


    $(frappe.estate_app_page.body).appendTo(this.page.main);

    total(); 
	page_chart();
	 // initial load

    let refreshBtn = document.querySelector("#refresh-total");

    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            console.log("refresh clicked");
            total();  // refresh value
        });
    }
  }
});