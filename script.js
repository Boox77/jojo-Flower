onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
document.getElementById('open-gift-btn').addEventListener('click', function() {
  // Animate gift opening
  const giftLid = document.querySelector('.gift-lid');
  const giftBox = document.querySelector('.gift-box');
  const button = this;
  
  // Lift the lid
  giftLid.style.transform = 'rotateX(-45deg) translateY(-30px)';
  giftLid.style.transition = 'all 1s ease';
  
  // Make gift box float up
  giftBox.style.transform = 'translateY(-100px) scale(1.2)';
  giftBox.style.transition = 'all 1.5s ease';
  
  // Hide button
  button.style.opacity = '0';
  button.style.transition = 'opacity 0.5s ease';
  
  // Wait for animation then show main content
  setTimeout(function() {
    // Hide landing page
    document.getElementById('landing-page').style.display = 'none';
    
    // Show main content (your flower, chats, etc)
    document.getElementById('main-content').style.display = 'block';
    
    // Now trigger your flower animation and everything else
    // Add your existing animation triggers here
  }, 2000); // 2 seconds after click
});
function closeChat() {
  const oceanChat = document.querySelector('.ocean-chat');
  
  // Add closing animation
  oceanChat.style.transform = 'translateY(-50%) translateX(500px)';
  oceanChat.style.opacity = '0';
  
  // Remove from page after animation
  setTimeout(() => {
    oceanChat.style.display = 'none';
  }, 800);
}

// Optional: Reopen chat if you want (add a button somewhere)
function openChat() {
  const oceanChat = document.querySelector('.ocean-chat');
  oceanChat.style.display = 'block';
  setTimeout(() => {
    oceanChat.style.transform = 'translateY(-50%) translateX(0)';
    oceanChat.style.opacity = '1';
  }, 50);
}