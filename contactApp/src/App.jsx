import React from 'react'
import Modal from './Modal'
import './App.css'
import '@ant-design/v5-patch-for-react-19';
import { Eye } from 'lucide-react';
import { useContact } from './zustand/useContact'
import { nanoid } from 'nanoid'
import { message } from 'antd'

const App = () => {
  const { contacts, setContacts } = useContact()

  const [open, setOpen] = React.useState(false)
  const [passwordModel, setPasswordModel] = React.useState(false)
  const [selectedContact, setSelectedContact] = React.useState(null)
  const [enteredPassword, setEnteredPassword] = React.useState('')
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    password: ''
  })

  const unlockContact = () => {
    if (!enteredPassword.trim()) {
      message.error('Please enter the password')
      return
    }

    const newpassword = btoa(enteredPassword)
    
    if(selectedContact.password === newpassword){
      const contactElement = document.getElementById(selectedContact.id)
      if (contactElement) {
        contactElement.textContent = selectedContact.phone // Show the actual phone number
      }
      message.success('Contact unlocked successfully!')
      setPasswordModel(false)
      setEnteredPassword('')
      setSelectedContact(null)
    }
    else{
      message.error('Incorrect password! Please try again.')
      setEnteredPassword('') 
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    // Validate required fields
    if (!formData.name.trim() || !formData.phone.trim() || !formData.password.trim()) {
      alert('⚠️ Please fill in all fields!')
      return
    }
    
    // Create new contact with unique ID
    const newContact = {
      id: nanoid(),
      name: formData.name.trim(),
      phone: formData.phone.trim(), 
      password: btoa(formData.password) // Encode password
    }
    
    console.log('Saving contact:', newContact)
    setContacts(newContact)
    setOpen(false)
    setFormData({ name: '', phone: '', password: '' })
  }

  const handleViewContact = (contact) => {
    setSelectedContact(contact)
    setEnteredPassword('')
    setPasswordModel(true)
  }

  return (
    <div className="app">
      <div className="header">
        <h1>🔒 Private Contact Manager</h1>
      </div>
      <div className="content">
        <button className="add-button" onClick={() => setOpen(true)}>➕ Add New Contact</button>
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <div>
          <h2>Add New Contact</h2>
          <div>
            <div className="form-field">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter name"
              />
            </div>

            <div className="form-field">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number"
              />
            </div>
            <div className="form-field">
              <label>Contact Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter password"
              />
            </div>
          </div>
          <button className="save-button" onClick={handleSave}>Save</button>
        </div>
      </Modal>
      <Modal open={passwordModel} onClose={() => {setPasswordModel(false); setEnteredPassword(''); setSelectedContact(null)}}>
        <div className="password-modal">
          <h2>🔐 Enter Password to View Contact</h2>
          <p style={{marginBottom: '1rem', color: '#7f8c8d'}}>Enter password for: <strong>{selectedContact?.name}</strong></p>
          <input
            type="password"
            placeholder="Enter password to unlock contact details"
            value={enteredPassword}
            onChange={(e) => setEnteredPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && unlockContact()}
          />
          <button className="password-submit" onClick={unlockContact}>🔓 Unlock Contact</button>
        </div>
      </Modal>

      <table className="contacts-table">
        <thead>
          <tr>
            <th>SN</th>
            <th>👤 Name</th>
            <th>📱 Phone</th>
            <th>🔍 Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact, index) => (
            <tr key={contact.id}>
              <td><strong>{index + 1}</strong></td>
              <td><strong>{contact.name}</strong></td>
              <td id={contact.id}>••••••••••</td>
              <td>
                <button className="eye-button" onClick={() => handleViewContact(contact)}>
                  <Eye />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App