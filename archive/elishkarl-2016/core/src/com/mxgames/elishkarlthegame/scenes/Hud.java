package com.mxgames.elishkarlthegame.scenes;

import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.OrthographicCamera;
import com.badlogic.gdx.graphics.g2d.BitmapFont;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.scenes.scene2d.Stage;
import com.badlogic.gdx.scenes.scene2d.ui.Label;
import com.badlogic.gdx.scenes.scene2d.ui.Table;
import com.badlogic.gdx.utils.viewport.FitViewport;
import com.badlogic.gdx.utils.viewport.Viewport;
import com.mxgames.elishkarlthegame.elishkarlthegame;

public class Hud {
    public Stage stage;
    private Viewport viewport;

    private Integer score;
    private Integer health;
    private Integer level;

    Label scoreLabel;
    Label levelLabel;
    Label healthLabel;

    public Hud(SpriteBatch sb){
        health = 100;
        score = 0;
        level = 1;

        viewport = new FitViewport(elishkarlthegame.gamewidth, elishkarlthegame.gameheight, new OrthographicCamera());
        stage = new Stage(viewport, sb);

        Table table = new Table();
        table.top();
        table.setFillParent(true);

        healthLabel = new Label("HEALTH: " + health, new Label.LabelStyle(new BitmapFont(), Color.WHITE));
        scoreLabel = new Label("SCORE: " + score, new Label.LabelStyle(new BitmapFont(), Color.WHITE));
        levelLabel = new Label("STAGE: " + level, new Label.LabelStyle(new BitmapFont(), Color.WHITE));
        levelLabel = new Label("STAGE: " + level, new Label.LabelStyle(new BitmapFont(), Color.WHITE));

        healthLabel.setFontScale(3);
        scoreLabel.setFontScale(3);
        levelLabel.setFontScale(3);

        table.add(healthLabel).expandX().padTop(100);
        table.add(scoreLabel).expandX().padTop(100);
        table.add(levelLabel).expandX().padTop(100);

        stage.addActor(table);
    }
}
