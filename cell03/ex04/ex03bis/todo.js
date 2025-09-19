$(function () {
  const STORAGE_KEY = "ft_list_items";
  const $input = $("#objective");
  const $list = $("#list");
  const $addBtn = $("#addBtn");

  function save() {
    const items = [];
    // لأننا نستخدم  نحافظ على الترتيب كما هو ظاهر
    $list.children("li").each(function () {
      items.push({
        text: $(this).text(),
        done: $(this).hasClass("done"),
      });
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const items = JSON.parse(raw);
      $list.empty();
      // نعيد البناء بنفس الترتيب المخزن
      items.forEach((it) => {
        const $li = $("<li>")
          .addClass("list-element")
          .toggleClass("done", !!it.done)
          .text(it.text);
        $list.append($li);
      });
    } catch (e) {
      // لو التخزين فاسد، نفرغه
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function addItem() {
    const txt = ($input.val() || "").trim();
    if (!txt) return;
    const $li = $("<li>").addClass("list-element").text(txt);
    $list.append($li);
    $input.val("");
    save();
  }

  // أحداث
  $addBtn.on("click", function (e) {
    e.preventDefault();
    addItem();
  });

  $input.on("keypress", function (e) {
    if ((e.which || e.keyCode) === 13) {
      e.preventDefault();
      addItem();
    }
  });

  // تبديل حالة المهمة (منتهية/غير منتهية) بالنقرة الواحدة
  $list.on("click", "li", function () {
    $(this).toggleClass("done");
    save();
  });

  // حذف بالمزدوج (مع تأكيد)
  $list.on("dblclick", "li", function () {
    if (confirm("Delete this task?")) {
      $(this).remove();
      save();
    }
  });
  load();
});
