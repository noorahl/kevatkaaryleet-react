import {useState} from 'react';
import {useMenu} from '../../hooks/apiHooks';
import MenuCard from './MenuCard';
import UpdateFood from './UpdateFood';

/**
 * Component for viewing, updating, and deleting restaurant menu items.
 *
 * @component
 * @returns Menu management interface.
 */

const UpdateMenu = () => {
  const [activeView, setActiveView] = useState('appetizer');
  const {menuArray, deleteMenu} = useMenu();
  const [selectedFood, setSelectedFood] = useState(null);

  const appetizers = menuArray.filter((item) => item.category_id === 1);

  const mainCourses = menuArray.filter((item) => item.category_id === 2);

  const desserts = menuArray.filter((item) => item.category_id === 3);

  const drinks = menuArray.filter((item) => item.category_id === 4);

  return (
    <div className=" ">
      <div className="text-2xl font-bold text-[#ffffff]">
        <ul className="flex flex-col sm:flex-row justify-evenly items-center w-full gap-2 sm:gap-0">
          <li>
            <button
              className="hover:underline font-bold p-1 text-2xl"
              onClick={() => setActiveView('appetizer')}
            >
              Alkupalat
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-2xl"
              onClick={() => setActiveView('mainCourse')}
            >
              Pääruuat
            </button>
          </li>

          <li>
            <button
              className="hover:underline font-bold p-1 text-2xl"
              onClick={() => setActiveView('dessert')}
            >
              Jälkiruuat
            </button>
          </li>
          <li>
            <button
              className="hover:underline font-bold p-1 text-2xl"
              onClick={() => setActiveView('drink')}
            >
              Juomat
            </button>
          </li>
        </ul>
      </div>
      <div className="">
        <div className="flex-1">
          {activeView === 'appetizer' && (
            <div>
              {selectedFood ? (
                <UpdateFood
                  food={selectedFood}
                  onClose={() => setSelectedFood(null)}
                />
              ) : appetizers.length === 0 ? (
                <p className="text-white text-xl text-center mt-10">
                  Alkupaloja ei ole saatavilla.
                </p>
              ) : (
                appetizers.map((item) => (
                  <MenuCard
                    key={item.food_id}
                    item={item}
                    onDelete={deleteMenu}
                    onUpdate={setSelectedFood}
                  />
                ))
              )}
            </div>
          )}

          {activeView === 'mainCourse' && (
            <div>
              {selectedFood ? (
                <UpdateFood
                  food={selectedFood}
                  onClose={() => setSelectedFood(null)}
                />
              ) : mainCourses.length === 0 ? (
                <p className="text-white text-xl text-center mt-10">
                  Pääruokia ei ole saatavilla.
                </p>
              ) : (
                mainCourses.map((item) => (
                  <MenuCard
                    key={item.food_id}
                    item={item}
                    onDelete={deleteMenu}
                    onUpdate={setSelectedFood}
                  />
                ))
              )}
            </div>
          )}

          {activeView === 'dessert' && (
            <div>
              {selectedFood ? (
                <UpdateFood
                  food={selectedFood}
                  onClose={() => setSelectedFood(null)}
                />
              ) : desserts.length === 0 ? (
                <p className="text-white text-xl text-center mt-10">
                  Jälkiruokia ei ole saatavilla.
                </p>
              ) : (
                desserts.map((item) => (
                  <MenuCard
                    key={item.food_id}
                    item={item}
                    onDelete={deleteMenu}
                    onUpdate={setSelectedFood}
                  />
                ))
              )}
            </div>
          )}

          {activeView === 'drink' && (
            <div>
              {selectedFood ? (
                <UpdateFood
                  food={selectedFood}
                  onClose={() => setSelectedFood(null)}
                />
              ) : drinks.length === 0 ? (
                <p className="text-white text-xl text-center mt-10">
                  Juomia ei ole saatavilla.
                </p>
              ) : (
                drinks.map((item) => (
                  <MenuCard
                    key={item.food_id}
                    item={item}
                    onDelete={deleteMenu}
                    onUpdate={setSelectedFood}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateMenu;
