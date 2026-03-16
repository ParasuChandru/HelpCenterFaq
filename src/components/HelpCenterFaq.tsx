import React, { useState, useEffect } from 'react';

type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

const categories = ['Booking', 'Payments', 'Account', 'Technical'];

export const HelpCenterFaq: React.FC = () => {
  const [faqList, setFaqList] = useState<FAQ[]>([]);
  const [search, setSearch] = useState('');
  const [filteredFaqs, setFilteredFaqs] = useState<FAQ[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('Booking');
  const [loading, setLoading] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/faqs?category=${selectedCategory}`)
      .then((res) => res.json())
      .then((data) => {
        setFaqList(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedCategory]);

  useEffect(() => {
    setFilteredFaqs(
      faqList.filter(faq =>
        faq.question.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, faqList]);

  const handleLiveChat = () => {
    setChatStarted(true);
    // TODO: Integrate with actual chat service
  };

  return (
    <div>
      <h2>Help Center FAQs</h2>
      <div>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              marginRight: 8,
              fontWeight: cat === selectedCategory ? 'bold' : 'normal'
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search FAQs"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ margin: '12px 0', width: '300px' }}
      />
      {loading ? (
        <div>Loading FAQs...</div>
      ) : (
        <ul>
          {filteredFaqs.length === 0 ? (
            <>
              <li>No FAQs found. Try another keyword or contact support.</li>
              <button onClick={handleLiveChat} style={{marginTop: 12, padding: '6px 12px'}}>
                Need more help? Start Live Chat
              </button>
              {chatStarted && <div>Live chat started! (Demo placeholder)</div>}
            </>
          ) : (
            filteredFaqs.map(faq => (
              <li key={faq.id}>
                <strong>{faq.question}</strong>
                <p>{faq.answer}</p>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};
