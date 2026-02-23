import Header from './components/Header.jsx'
import EventList from './EventList.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RegistrationPage from './pages/RegistrationPage.jsx';
import ParticipantsPage from './pages/ParticipantsPage.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery, toggleFavorite } from './store/eventsSlice';
import AnalyticsPage from './pages/AnalyticsPage.jsx';

export default function App() {
  const dispatch = useDispatch();
  const { items: events, searchQuery, favorites } = useSelector((state) => state.events);

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav-menu">
          <Link to="/">Головна</Link>
          <Link to="/analytics" style={{ marginLeft: '15px' }}>Аналітика</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={
            <>
              <Header search={searchQuery} setSearch={(val) => dispatch(setSearchQuery(val))} />
              <EventList 
                events={filteredEvents} 
                favorites={favorites} 
                onToggleFavorite={(id) => dispatch(toggleFavorite(id))} 
              />
            </>
          } />
          <Route path="/register/:eventId" element={<RegistrationPage />} />
          <Route path="/participants/:eventId" element={<ParticipantsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}