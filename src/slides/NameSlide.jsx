import SlideHeader from '../components/SlideHeader'
import Bricks from '../components/Bricks'
import Card from '../components/Card'

export default function NameSlide() {
  return (
    <div>
      <SlideHeader eyebrow="Назва" title="Чому «МУР»?" />
      <Bricks letters={['М', 'У', 'Р']} />
      <div className="cards two">
        <Card>
          <h3>Стус</h3>
          <p>Відлуння рядка з вірша Василя Стуса «Що ти сказав?» — про мур імперії.</p>
        </Card>
        <Card>
          <h3>МУР = Мистецький український рух</h3>
          <p>
            Так називалася організація українських письменників у таборах для переміщених осіб після
            Другої світової.
          </p>
        </Card>
      </div>
    </div>
  )
}
