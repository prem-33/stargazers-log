fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Unable to load events.json (${response.status})`);
    }
    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    list.replaceChildren();

    events.forEach((event) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const repoPath = event.name
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/");

      link.href = `https://github.com/${repoPath}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = event.name;

      const date = document.createElement("time");
      date.dateTime = event.starred;
      date.textContent = new Intl.DateTimeFormat("en", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(`${event.starred}T00:00:00`));

      const starred = document.createElement("span");
      starred.className = "starred-date";
      starred.append("Starred ", date);

      item.append(link, starred);
      list.appendChild(item);
    });
  })
  .catch((error) => {
    const list = document.querySelector("#starred");
    list.replaceChildren();

    const item = document.createElement("li");
    item.className = "load-error";
    item.textContent = error.message;
    list.appendChild(item);
  });
