import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import Input from '../../../component/common/Input';
import Button from '../../../component/common/Button';

const UserProfile = () => {
  const { user, login } = useAuth();
  const [form, setForm]   = useState({ name: user?.name ?? '', email: user?.email ?? '', phone: user?.phone ?? '' });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    login({ ...user, ...form }); // update user in context
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#3d2c1e', marginBottom: '1.5rem' }}>My Profile</h1>

      {/* Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem',
        background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '1.5rem' }}>
        <div style={{ width: '72px', height: '72px', borderRadius: '50%',
          background: 'linear-gradient(135deg,#ff9966,#ff6b35)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', color: 'white', fontWeight: 700, flexShrink: 0 }}>
          {(form.name || form.email || 'U')[0].toUpperCase()}
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem', color: '#3d2c1e' }}>{form.name || 'User'}</p>
          <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '13px' }}>{form.email}</p>
          <span style={{ fontSize: '11px', background: '#dbeafe', color: '#2563eb',
            padding: '2px 8px', borderRadius: '10px', fontWeight: 600, textTransform: 'capitalize' }}>
            {user?.role ?? 'user'}
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSave} style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '1.8rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ margin: '0 0 0.5rem', color: '#3d2c1e' }}>Edit Info</h3>
        <Input label="Full Name"    name="name"  value={form.name}  onChange={handleChange} placeholder="Your name" />
        <Input label="Email"        name="email" value={form.email} onChange={handleChange} type="email" required />
        <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} placeholder="+855 ..." />

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Button type="submit" variant="primary">Save Changes</Button>
          {saved && <span style={{ color: '#16a34a', fontSize: '14px', fontWeight: 600 }}>✓ Saved!</span>}
        </div>
      </form>
    </div>
  );
};

export default UserProfile;