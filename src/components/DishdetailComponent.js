import React, { Component } from 'react';
import { CardHeader, Media } from 'reactstrap'; 
import { Card, CardImg, CardImgOverlay, CardText, CardBody,
    CardTitle } from 'reactstrap';
    import moment from 'moment';

class DishDetail extends Component{
    constructor(props) {
        super(props);

        this.state = {
            selectedDish: null
        }
    }
    renderDish(dish){
        return(
        <div className="col-12 col-md-5 m-1">
        <Card>
        <CardImg top src={dish.image} alt={dish.name} />
        <CardBody>
          <CardTitle>{dish.name}</CardTitle>
          <CardText>{dish.description}</CardText>
        </CardBody>
    </Card>
    </div>
        );
    }
    renderComments(dish){
        return(
        <div className="col-12 col-md-5 m-1">
        <Card>
        <CardHeader>Comments</CardHeader>

        
        {dish.comments.map(d => (
        <ul key={d.id}><CardText > {d.comment}</CardText>
                        <CardText >-- {d.author}, {moment(d.date).format('MMM DD, YYYY')}</CardText>
        </ul>)
        )}
        
       
    </Card>
    </div>
        );
    }
    render() {
        
        const dish = this.props.dish;
            return (
                <div className="row">            
           {this.renderDish(dish)}
           {this.renderComments(dish)}

            </div>
              
            );
        

}
}
export default DishDetail;