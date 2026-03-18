frappe.pages['database-console'].on_page_load = function (wrapper) {
  new MyPage(wrapper);
};

MyPage = Class.extend({
  init: function (wrapper) {
    this.page = frappe.ui.make_app_page({
      parent: wrapper,
      title: "Database Console",
      single_column: true
    });

    this.load_datatable();
  },

  load_datatable: function () {
    let script = document.createElement("script");
    script.src =
      "https://unpkg.com/frappe-datatable@latest/dist/frappe-datatable.min.js";

    script.onload = () => {
      this.make();
    };

    document.head.appendChild(script);
  },

  make: function () {
    $(frappe.render_template(frappe.estate_app_page.body)).appendTo(
      this.page.main
    );

    const makeTable = function (data) {
      if (!data || !data.length) {
        $("#queryResult").html("No Data Found");
        return;
      }

      let columns = Object.keys(data[0]).map((col) => ({
        name: col,
        id: col
      }));

      $("#queryResult").empty();

      new DataTable("#queryResult", {
        columns: columns,
        data: data,
        layout: "fixed",   // important for scroll
        height: 400,       // enables vertical scroll
        serialNoColumn: true,
        inlineFilters: true,
        checkboxColumn: false,
        noDataMessage: "No Results Found"
      });
    };

    const makeQuery = function (formQuery) {
      frappe.call({
        method:
          "estate_app.estate_app.page.database_console.database_console.query_database",
        args: { query: formQuery },

        callback: function (r) {
          console.log(r);

          if (r.message.reply === 1) {
            makeTable(r.message.content);
          } else {
            $("#queryResult").html("<pre>" + r.message.content + "</pre>");
          }
        }
      });
    };

    $("#queryForm").on("submit", function (e) {
      e.preventDefault();

      let formquery = $("#query").val();

      if (formquery.length > 1) {
        makeQuery(formquery);
      }
    });
  }
});

let body = `
<div>

<form id="queryForm">

<div class="form-group">
<label>Enter SQL Query</label>

<textarea class="form-control" id="query" rows="5" placeholder="Enter Query"></textarea>

<small class="form-text text-danger">
Think Before You Type
</small>

</div>

<button type="submit" class="btn btn-primary">
Submit
</button>

</form>

</div>

<br>

<div id="queryResult"></div>
`;

frappe.estate_app_page = {
  body: body
};