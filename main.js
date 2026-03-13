let avatarData = [];

document.querySelector(".search").addEventListener("click", function () {
  const searchHash = document.querySelector("#search-hash").value;

  fetchHash(searchHash);
});

function fetchHash(query) {
  const url = "https://api.github.com/repos/facebook/react/commits/" + query;

  fetch(url, {
    method: "GET",
    dataType: "json",
  })
    .then((res) => res.json())
    .then((data) => addAvatarData(data));
}

function addAvatarData(data) {
  // avatarData = [];

  const avatarObj = {
    login: data.author.login || null,
    avatar_url: data.author.avatar_url || null,
  };
  avatarData.push(avatarObj);
  console.log(avatarObj);
  renderAvatar(avatarData);
}

function renderAvatar(array) {
  const avatarsDiv = document.querySelector(".avatars");

  for (let i = 0; i < array.length; i++) {
    const avatar = array[i];

    const template = `
      <div class="col-md-4">
        <div class="border p-3 h-100 text-center">
          <h4>Login: ${avatar.login}</h4>            
          <img src="${avatar.avatar_url}" alt="" class="img-fluid"/>
        </div>  
      </div>`;
    avatarsDiv.insertAdjacentHTML("beforeend", template);
  }
}
