// Enquiry form shared by every page. Replace with the WordPress form when this goes live.
document.querySelector('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 location.href='mailto:info@macrosqlacademy.com?subject='+encodeURIComponent('Course enquiry: '+f.get('course'))+'&body='+encodeURIComponent(`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nCourse: ${f.get('course')}\n\n${f.get('msg')}`)};
