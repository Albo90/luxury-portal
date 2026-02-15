import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import { toast } from 'react-toastify';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const profile = user?.profile || {};

  const [formData, setFormData] = useState({
    phone: profile.phone || '',
    address: profile.address || '',
    city: profile.city || '',
    country: profile.country || '',
    postal_code: profile.postal_code || '',
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(formData);
      toast.success('Profilo aggiornato');
    } catch (err) {
      toast.error('Errore nel salvataggio');
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="container">
        <h1>Il mio Profilo</h1>

        <div className="profile-layout">
          <div className="profile-card profile-info">
            <h2>Dati Account</h2>
            <div className="info-row"><span>Username</span><strong>{user.username}</strong></div>
            <div className="info-row"><span>Email</span><strong>{user.email}</strong></div>
            <div className="info-row"><span>Nome</span><strong>{user.first_name} {user.last_name}</strong></div>
            {profile.is_vip && (
              <div className="vip-badge">⭐ Cliente VIP</div>
            )}
            {profile.loyalty_points > 0 && (
              <div className="info-row"><span>Punti fedeltà</span><strong>{profile.loyalty_points}</strong></div>
            )}
          </div>

          <div className="profile-card">
            <h2>Indirizzo di Spedizione</h2>
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label>Telefono</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Indirizzo</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Città</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>CAP</label>
                  <input type="text" name="postal_code" value={formData.postal_code} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Paese</label>
                <input type="text" name="country" value={formData.country} onChange={handleChange} />
              </div>
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? 'Salvataggio...' : 'Salva modifiche'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
