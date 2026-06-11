$(function () {
  const $taskInput = $("#taskInput");
  const $taskList = $("#taskList");
  const $message = $("#message");

  function addTask() {
    const taskText = $taskInput.val().trim();

    if (taskText === "") {
      $message.text("Поле є обовʼязковим. Введіть текст завдання");
      $taskInput.focus();
      return;
    }

    const $taskItem = $("<li></li>");
    const $text = $("<span></span>").addClass("task-text").text(taskText);
    const $deleteButton = $("<button></button>")
      .attr("type", "button")
      .addClass("deleteTask")
      .text("Видалити");

    $taskItem.append($text, $deleteButton);
    $taskList.prepend($taskItem);

    $taskInput.val("").focus();
    $message.text("");
  }

  $("#addTask").on("click", addTask);

  $taskInput.on("keydown", function (event) {
    if (event.key === "Enter") {
      addTask();
    }
  });

  $taskList.on("click", ".deleteTask", function () {
    $(this).parent().remove();
  });

  $("#clearList").on("click", function () {
    $taskList.empty();
    $message.text("");
    $taskInput.focus();
  });
});
