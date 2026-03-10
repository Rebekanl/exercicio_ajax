$(document).ready(function(){
    fetch('https://api.github.com/users/Rebekanl')
        .then(response => response.json())
        .then(json => {
            $('#repositorios .numero').text(json.public_repos);
            $('#seguidores .numero').text(json.followers);
            $('#seguindo .numero').text(json.following);
            $('.profile-avatar').attr('src', json.avatar_url);
            $('.profile-link').attr('href', json.html_url).text(json.html_url);
        })
        .catch(erro => {
            console.log("Erro ao buscar dados do Github:", erro);
            alert("Ocorreu um erro ao buscar os dados do Github");
        });
});