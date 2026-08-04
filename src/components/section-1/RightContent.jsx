
import RightCard from './RightCard'

const RightContent = (props) => {

  return (
    <div id='right' className='h-full px-15 py-4 w-3/4 bg-gray-200 flex flex-nowrap overflow-x-auto gap-10 rou'>
      {props.users.map(function (elem, idx) {

        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} para={elem.para} />
      })}

    </div>

  )
}
export default RightContent