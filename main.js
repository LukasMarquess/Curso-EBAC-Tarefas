document.addEventListener('DOMContentLoaded', function() {
    const name = document.querySelector('.profile-name');
    const username = document.querySelector('.profile-username');
    const avatar = document.querySelector('.profile-avatar');
    const repos = document.querySelector('.numbers-item:nth-child(1)');
    const followers = document.querySelector('.numbers-item:nth-child(2)');
    const following = document.querySelector('.numbers-item:nth-child(3)');
    const links = document.querySelector('.profile-link');

    fetch('https://api.github.com/users/LukasMarquess')
        .then(response => response.json())
        .then(data => {
            name.textContent = data.name;
            username.textContent = `${data.login}`;
            avatar.src = data.avatar_url;
            repos.innerHTML = `<h4>Repositórios</h4> ${data.public_repos}`;
            followers.innerHTML = `<h4>Seguidores</h4> ${data.followers}`;
            following.innerHTML = `<h4>Seguindo</h4> ${data.following}`;
            links.href = data.html_url;
        })
        .catch(error => console.error('Error fetching GitHub data:', error));
});