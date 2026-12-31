package com.mxgames.elishkarlthegame.sprites;

import com.badlogic.gdx.graphics.g2d.Sprite;
import com.badlogic.gdx.physics.box2d.Body;
import com.badlogic.gdx.physics.box2d.BodyDef;
import com.badlogic.gdx.physics.box2d.CircleShape;
import com.badlogic.gdx.physics.box2d.FixtureDef;
import com.badlogic.gdx.physics.box2d.World;
import com.mxgames.elishkarlthegame.elishkarlthegame;

public class Elishkarl extends Sprite {
    public World world;
    public Body b2body;

    public Elishkarl(World world) {
        this.world = world;
        defineElishkarl();
    }

    public void defineElishkarl() {
        BodyDef bdef = new BodyDef();
        bdef.position.set(96 / elishkarlthegame.ppm, 96 / elishkarlthegame.ppm);
        bdef.type = BodyDef.BodyType.DynamicBody;
        b2body = world.createBody(bdef);

        FixtureDef fdef = new FixtureDef();
        CircleShape shape = new CircleShape();
        shape.setRadius(5 / elishkarlthegame.ppm);

        fdef.shape = shape;
        b2body.createFixture(fdef);


    }
}
