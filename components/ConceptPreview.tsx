import type { Project } from '@/lib/data';

export function ConceptWindow({ p }: { p: Project }) {
  const url = p.name.toLowerCase().replaceAll(' / ', '-').replaceAll(' ', '-');
  return (
    <div className="project-window">
      <div className="window-bar"><i /><i /><i /><span>{url}.com</span></div>
      {p.color === 'nova' && (
        <div className="nova-preview">
          <div className="pv-nav"><b>nova</b><span>Save</span><span>Send</span><span>Invest</span><em>Get the app</em></div>
          <h4>Money,<br />moving <em>forward.</em></h4>
          <p>The money app for people with plans.</p>
          <div className="nova-chart"><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="nova-balance"><small>BALANCE</small><b>₦2.48M</b><i>+12.4%</i></div>
          <small className="pv-foot">YOUR NEXT CHAPTER STARTS HERE ↗</small>
        </div>
      )}
      {p.color === 'morrow' && (
        <div className="morrow-preview">
          <div className="pv-nav"><b>morrow</b><span>Shop</span><span>Rituals</span><span>Journal</span><em>Bag (2)</em></div>
          <small>THE ART OF EVERYDAY CARE</small>
          <h4>Skin, in<br />your own <i>time.</i></h4>
          <div className="morrow-product"><span>morrow</span><b>M</b><u>Daily serum</u></div>
          <div className="morrow-product two"><b>M</b><u>Cleanser</u></div>
          <div className="pv-pill">Find your ritual →</div>
        </div>
      )}
      {p.color === 'form' && (
        <div className="form-preview">
          <div className="pv-nav"><b>FORM</b><span>Projects</span><span>Studio</span><span>Journal</span><em>Enquire</em></div>
          <small>FORM / STUDIO</small>
          <h4>Space for<br /><i>new ideas.</i></h4>
          <div className="form-shape" /><div className="form-shape two" />
          <span className="pv-foot">ARCHITECTURE · INTERIORS · OBJECTS</span>
        </div>
      )}
    </div>
  );
}

export function PhoneMock({ p }: { p: Project }) {
  return (
    <div className={`phone ${p.color}`}>
      <div className="phone-notch" />
      <div className="phone-screen">
        {p.color === 'nova' && <><small>GOOD MORNING</small><b>₦2.48M</b><div className="ph-chart"><span /><span /><span /><span /><span /><span /></div><div className="ph-row"><i /> <span>Save</span></div><div className="ph-row"><i /> <span>Send</span></div><div className="ph-row"><i /> <span>Invest</span></div></>}
        {p.color === 'morrow' && <><small>YOUR RITUAL</small><div className="ph-card" /><div className="ph-card two" /><span className="ph-btn">Add to bag · ₦18,500</span></>}
        {p.color === 'form' && <><small>PROJECTS</small><div className="ph-shape" /><b>House on the Ridge</b><small>RESIDENTIAL · 2025</small><div className="ph-shape two" /></>}
      </div>
    </div>
  );
}
