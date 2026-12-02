$(document).ready(function () {
    const $ftList = $("#ft_list");

    function saveCookies() {
        const items = [];
        $ftList.children("div").each(function () {
            items.push($(this).text());
        });
        const jsonStr = encodeURIComponent(JSON.stringify(items));
        document.cookie = "ft_todo_bis=" + jsonStr + "; path=/; max-age=31536000";
    }

    function loadCookies() {
        const cookies = document.cookie.split("; ");
        for (let i = 0; i < cookies.length; i++) {
            const parts = cookies[i].split("=");
            if (parts[0] === "ft_todo_bis" && parts[1]) {
                try {
                    const items = JSON.parse(decodeURIComponent(parts[1]));
                    for (let j = items.length - 1; j >= 0; j--) {
                        addTodoElement(items[j], false);
                    }
                } catch (e) {
                    console.error(e);
                }
            }
        }
    }

    function addTodoElement(text, shouldSave) {
        const $todoDiv = $("<div></div>").text(text);

        $todoDiv.on("click", function () {
            if (confirm("Do you want to remove this to-do item?")) {
                $(this).remove();
                saveCookies();
            }
        });

        $ftList.prepend($todoDiv);

        if (shouldSave) {
            saveCookies();
        }
    }

    $("#newBtn").on("click", function () {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && task.trim() !== "") {
            addTodoElement(task.trim(), true);
        }
    });

    loadCookies();
});
