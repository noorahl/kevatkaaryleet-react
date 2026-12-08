import {useState} from 'react';
import {useAnnouncement, useDiscount} from '../hooks/apiHooks';
import Announcement from '../components/admin/Announcement';
import AddAnnouncement from '../components/admin/AddAnnouncement';
import UpdateContactInfo from '../components/admin/UpdateContactInfo';
import AddMenu from '../components/admin/AddMenu';
import UpdateMenu from '../components/admin/UpdateMenu';
import OrdersView from './OrdersView';
import Discount from '../components/admin/Discount';
import AddDiscount from '../components/admin/AddDiscount';

/**
 * Admin page for managing and updating restaurant settings.
 *
 * @component
 * @returns Restaurant settings interface.
 */

const Settings = () => {
  const [activeView, setActiveView] = useState('menu');
  const {announcementArray, deleteAnnouncement, postAnnouncement} =
    useAnnouncement();
  const {postDiscount} = useDiscount();

  return (
    <div className="m-6 bg-[#e7e6de] rounded-4xl max-w-[90%] mx-auto flex justify-center gap-16 p-10 flex-col md:flex-row">
      <div className="bg-[#9c9284] rounded-3xl p-4 md:p-8 w-full md:w-1/4 md:max-w-[320px] min-h-0 md:min-h-[600px]">
        <ul>
          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('menu')}
            >
              Ruokalista
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('addMenu')}
            >
              Lisää ruokalistaan
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('discount')}
            >
              Kampanjat
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('addDiscount')}
            >
              Lisää kampanja
            </button>
          </li>

          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('announcements')}
            >
              Tiedotteet
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('addAnnouncements')}
            >
              Lisää tiedote
            </button>
          </li>

          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('contact')}
            >
              Yhteystiedot
            </button>
          </li>

          <li>
            <button
              className="hover:underline font-bold p-1 text-xl"
              onClick={() => setActiveView('orders')}
            >
              Tilaukset
            </button>
          </li>
        </ul>
      </div>
      <div className="bg-[#9c9284] rounded-3xl p-5 md:p-10 w-full md:w-2/3 min-w-0 h-[600px] overflow-y-auto">
        <div className="flex-1">
          {activeView === 'menu' && (
            <div>
              <UpdateMenu />
            </div>
          )}

          {activeView === 'addMenu' && (
            <div>
              <h2 className="text-2xl font-bold text-[#ffffff]">
                Lisää ruokalistaan
              </h2>
              <AddMenu />
            </div>
          )}

          {activeView === 'discount' && (
            <div>
              <h2 className="text-2xl font-bold text-[#ffffff]">Kampanjat</h2>
              <Discount />
            </div>
          )}

          {activeView === 'addDiscount' && (
            <div>
              <h2 className="text-2xl font-bold text-[#ffffff']">
                Lisää kampanja
              </h2>
              <AddDiscount postDiscount={postDiscount} />
            </div>
          )}

          {activeView === 'announcements' && (
            <div>
              <h2 className="text-2xl font-bold text-[#ffffff]">
                Aiemmat tiedotteet
              </h2>
              {announcementArray.length === 0 ? (
                <p className="text-white text-xl text-center mt-10">
                  Tiedotteita ei ole saatavilla.
                </p>
              ) : (
                announcementArray.map((item) => (
                  <Announcement
                    key={item.announcement_id}
                    item={item}
                    onDelete={deleteAnnouncement}
                  />
                ))
              )}
            </div>
          )}

          {activeView === 'addAnnouncements' && (
            <div>
              <h2 className="text-2xl font-bold text-[#ffffff]">
                Uusi tiedote
              </h2>
              <AddAnnouncement postAnnouncement={postAnnouncement} />
            </div>
          )}

          {activeView === 'contact' && (
            <div>
              <h2 className="text-2xl font-bold">Yhteystiedot</h2>
              <UpdateContactInfo />
            </div>
          )}

          {activeView === 'orders' && (
            <div>
              <h2 className="text-2xl font-bold">Tilaukset</h2>
              <OrdersView />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
