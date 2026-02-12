// Development Auth Bypass - Use only for testing
// Add this to your browser's localStorage to simulate being logged in

// Open browser console and run:
localStorage.setItem('userId', '12345678-1234-1234-1234-123456789012');
localStorage.setItem('username', 'test_dev_user');
localStorage.setItem('email', 'test@halodev.com');
localStorage.setItem('avatar', 'https://i.pravatar.cc/150?img=1');

// Then refresh the page or navigate to /home
window.location.href = '/home';

// To clear the test session:
// localStorage.clear();