const slug = new URLSearchParams(location.search).get('p');
const known = ["homelab-infrastructure","network-infrastructure-lab","network-server-monitoring","software-development"];
if (known.includes(slug)) location.replace('./' + slug + '.html');
