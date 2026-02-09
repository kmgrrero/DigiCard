const profileData={
name:'Kim Guerrero',
designation:'Account Manager',
company:'Secur Links Network and Technologies, Inc.',
contactNumber:'+63 985 336 3677',
email:'kim@secur.ph',
telephoneNumber:'+632 8890-6119',
linkedin:'https://www.linkedin.com/in/kim-guerrero-5129b0292/',
website:'https://www.secur.ph'
};

function generateVCF(){
const vcfData=`BEGIN:VCARD
VERSION:3.0
FN:${profileData.name}
ORG:${profileData.company}
TITLE:${profileData.designation}
TEL;TYPE=CELL:${profileData.contactNumber}
TEL;TYPE=WORK:${profileData.telephoneNumber}
EMAIL:${profileData.email}
URL:${profileData.website}
URL;TYPE=LINKEDIN:${profileData.linkedin}
END:VCARD`;

const blob=new Blob([vcfData],{type:'text/vcard'});
const url=window.URL.createObjectURL(blob);
const link=document.createElement('a');
link.href=url;
link.download=`${profileData.name}.vcf`;
link.click();
}

document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.contact-item').forEach(item=>{
item.addEventListener('click',()=>{
const copyText=item.getAttribute('data-copy');
const url=item.getAttribute('data-url');

if(url){window.open(url,'_blank');}
if(copyText){navigator.clipboard.writeText(copyText);}
});
});

document.getElementById('saveButton')
.addEventListener('click',generateVCF);
});
