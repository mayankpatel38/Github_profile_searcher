const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const profileCard = document.getElementById('profileCard');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');

const avatar = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const usernameLink = document.getElementById('usernameLink');
const bio = document.getElementById('bio');
const joinDate = document.getElementById('joinDate');
const repos = document.getElementById('repos');
const followers = document.getElementById('followers');
const following = document.getElementById('following');
const locationEl = document.getElementById('location');
const blogLink = document.getElementById('blogLink');
const twitterLink = document.getElementById('twitterLink');
const companyEl = document.getElementById('company');

function setLoading(isLoading) {
  loadingState.classList.toggle('hidden', !isLoading);
  profileCard.classList.add('hidden');
  errorState.classList.add('hidden');
}

function showProfile(data) {
  profileCard.classList.remove('hidden');
  loadingState.classList.add('hidden');
  errorState.classList.add('hidden');

  avatar.src = data.avatar_url || '';
  nameEl.textContent = data.name || data.login || 'No name';
  usernameLink.href = data.html_url || '#';
  usernameLink.textContent = data.login ? '@' + data.login : '';
  bio.textContent = data.bio || 'No bio available';

  if (data.created_at) {
    const d = new Date(data.created_at);
    joinDate.textContent = 'Joined: ' + d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } else {
    joinDate.textContent = 'Joined: N/A';
  }

  repos.textContent = data.public_repos ?? '0';
  followers.textContent = data.followers ?? '0';
  following.textContent = data.following ?? '0';

  locationEl.textContent = data.location || 'Not available';
  blogLink.href = data.blog || '#';
  blogLink.textContent = data.blog ? new URL(data.blog).hostname : 'No blog';
  blogLink.style.display = data.blog ? 'inline' : 'none';

  twitterLink.href = data.twitter_username ? `https://twitter.com/${data.twitter_username}` : '#';
  twitterLink.textContent = data.twitter_username ? '@' + data.twitter_username : 'Not available';
  twitterLink.style.display = data.twitter_username ? 'inline' : 'none';

  companyEl.textContent = data.company || 'Not available';
}

function showError() {
  errorState.classList.remove('hidden');
  profileCard.classList.add('hidden');
  loadingState.classList.add('hidden');
}

async function fetchGitHubUser(username) {
  if (!username.trim()) {
    showError();
    return;
  }
  setLoading(true);
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username.trim())}`);
    if (!response.ok) {
      if (response.status === 404) {
        showError();
      } else {
        showError();
      }
      return;
    }
    const data = await response.json();
    showProfile(data);
  } catch (err) {
    showError();
  }
}

function handleSearch() {
  const username = searchInput.value.trim();
  if (username) {
    fetchGitHubUser(username);
  } else {
    showError();
  }
}

searchBtn.addEventListener('click', handleSearch);

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

searchInput.addEventListener('focus', () => {
  searchInput.select();
});

window.addEventListener('load', () => {
  searchInput.focus();
  fetchGitHubUser('octocat');
});